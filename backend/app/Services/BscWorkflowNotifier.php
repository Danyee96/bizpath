<?php

namespace App\Services;

use App\Models\BalancedScorecard;
use App\Models\BscActionPlan;
use App\Models\BscKpi;
use App\Models\BscObjective;
use App\Models\InAppNotification;
use App\Models\User;
use Illuminate\Support\Collection;

/**
 * Persists in-app notifications for BSC workflows (role-aware recipients via Spatie permissions).
 */
class BscWorkflowNotifier
{
    private function actorLabel(User $user): string
    {
        $name = trim((string) ($user->full_name ?? ''));

        return $name !== '' ? $name : (string) ($user->email ?? 'User');
    }

    /** Users who can approve scorecards/objectives/KPIs (same gate across BSC APIs). */
    private function approvers(?User $exclude = null): Collection
    {
        $q = User::query()->permission('approve scorecards')->where('status', 'active');
        if ($exclude) {
            $q->where('id', '!=', $exclude->id);
        }

        return $q->get();
    }

    private function notifyMany(Collection $users, ?User $actor, string $eventType, ?string $entityType, ?int $entityId, string $title, ?string $body, array $meta = [], string $segment = 'inbox'): void
    {
        foreach ($users as $user) {
            if (! $user instanceof User) {
                continue;
            }
            $this->insert($user->id, $actor?->id, $eventType, $entityType, $entityId, $title, $body, $meta, $segment);
        }
    }

    private function notifyUser(?int $userId, ?User $actor, string $eventType, ?string $entityType, ?int $entityId, string $title, ?string $body, array $meta = [], string $segment = 'inbox'): void
    {
        if ($userId === null) {
            return;
        }
        if ($actor && (int) $userId === (int) $actor->id) {
            /** Avoid notifying actors about their own action where redundant */
            return;
        }
        $this->insert($userId, $actor?->id, $eventType, $entityType, $entityId, $title, $body, $meta, $segment);
    }

    private function insert(int $userId, ?int $actorId, string $eventType, ?string $entityType, ?int $entityId, string $title, ?string $body, array $meta, string $segment): void
    {
        InAppNotification::create([
            'user_id' => $userId,
            'actor_user_id' => $actorId,
            'event_type' => $eventType,
            'entity_type' => $entityType,
            'entity_id' => $entityId,
            'title' => $title,
            'body' => $body,
            'meta' => $meta ?: null,
            'segment' => $segment,
        ]);
    }

    // ── Balanced scorecard ────────────────────────────────────────────────

    public function balancedScorecardCreated(BalancedScorecard $bsc, User $actor): void
    {
        if ($bsc->status === 'pending') {
            $this->notifyMany($this->approvers($actor), $actor, 'bsc_unit_pending', 'balanced_scorecard', $bsc->id,
                'Scorecard pending approval',
                sprintf('"%s" was submitted for approval by %s.', $bsc->name, $this->actorLabel($actor)),
                ['unit_name' => $bsc->name]);
        } elseif ($bsc->status === 'approved') {
            $this->notifyUser($bsc->created_by, $actor, 'bsc_unit_approved_auto', 'balanced_scorecard', $bsc->id,
                'Scorecard approved',
                sprintf('"%s" was created and approved.', $bsc->name),
                ['unit_name' => $bsc->name], 'general');
        }
    }

    public function balancedScorecardUpdated(BalancedScorecard $bsc, User $actor): void
    {
        $this->notifyUser($bsc->created_by, $actor, 'bsc_unit_updated', 'balanced_scorecard', $bsc->id,
            'Scorecard updated',
            sprintf('"%s" was updated by %s.', $bsc->name, $this->actorLabel($actor)),
            ['unit_name' => $bsc->name], 'general');
    }

    public function balancedScorecardSubmitted(BalancedScorecard $bsc, User $actor): void
    {
        if ($bsc->status !== 'pending') {
            return;
        }
        $this->notifyMany($this->approvers($actor), $actor, 'bsc_unit_pending', 'balanced_scorecard', $bsc->id,
            'Scorecard pending approval',
            sprintf('"%s" was submitted for approval by %s.', $bsc->name, $this->actorLabel($actor)),
            ['unit_name' => $bsc->name]);
    }

    public function balancedScorecardAutoApproved(BalancedScorecard $bsc, User $actor): void
    {
        $this->notifyUser($bsc->created_by, $actor, 'bsc_unit_approved_auto', 'balanced_scorecard', $bsc->id,
            'Scorecard approved',
            sprintf('"%s" was approved automatically for %s.', $bsc->name, $this->actorLabel($actor)),
            ['unit_name' => $bsc->name], 'general');
    }

    public function balancedScorecardApproved(BalancedScorecard $bsc, User $actor): void
    {
        $uid = $bsc->submitted_by ?: $bsc->created_by;
        $this->notifyUser($uid, $actor, 'bsc_unit_approved', 'balanced_scorecard', $bsc->id,
            'Scorecard approved',
            sprintf('"%s" was approved by %s.', $bsc->name, $this->actorLabel($actor)),
            ['unit_name' => $bsc->name]);
    }

    public function balancedScorecardRejected(BalancedScorecard $bsc, User $actor): void
    {
        $uid = $bsc->submitted_by ?: $bsc->created_by;
        $this->notifyUser($uid, $actor, 'bsc_unit_rejected', 'balanced_scorecard', $bsc->id,
            'Scorecard rejected',
            sprintf('"%s" was rejected by %s.', $bsc->name, $this->actorLabel($actor)),
            ['unit_name' => $bsc->name]);
    }

    /** @param  array{name?: string, created_by?: int|null}  $snapshot */
    public function balancedScorecardDeleted(array $snapshot, User $actor): void
    {
        $cid = $snapshot['created_by'] ?? null;
        $name = $snapshot['name'] ?? 'Unit';
        $this->notifyUser($cid, $actor, 'bsc_unit_deleted', null, null,
            'Scorecard deleted',
            sprintf('"%s" was deleted by %s.', $name, $this->actorLabel($actor)),
            ['unit_name' => $name]);
    }

    // ── Objectives ────────────────────────────────────────────────────────

    public function objectiveCreated(BscObjective $obj, User $actor): void
    {
        if ($obj->status === 'pending') {
            $this->notifyMany($this->approvers($actor), $actor, 'bsc_objective_pending', 'bsc_objective', $obj->id,
                'Objective pending approval',
                sprintf('"%s" was submitted for approval by %s.', $obj->name, $this->actorLabel($actor)),
                ['objective_name' => $obj->name, 'balanced_scorecard_id' => $obj->balanced_scorecard_id]);
        } elseif ($obj->status === 'approved') {
            $this->notifyUser($obj->created_by, $actor, 'bsc_objective_approved_auto', 'bsc_objective', $obj->id,
                'Objective approved',
                sprintf('"%s" was created and approved.', $obj->name),
                ['objective_name' => $obj->name], 'general');
        }
    }

    public function objectiveUpdated(BscObjective $obj, User $actor): void
    {
        $this->notifyUser($obj->created_by, $actor, 'bsc_objective_updated', 'bsc_objective', $obj->id,
            'Objective updated',
            sprintf('"%s" was updated by %s.', $obj->name, $this->actorLabel($actor)),
            ['objective_name' => $obj->name], 'general');
    }

    public function objectiveSubmitted(BscObjective $obj, User $actor): void
    {
        if ($obj->status !== 'pending') {
            return;
        }
        $this->notifyMany($this->approvers($actor), $actor, 'bsc_objective_pending', 'bsc_objective', $obj->id,
            'Objective pending approval',
            sprintf('"%s" was submitted for approval by %s.', $obj->name, $this->actorLabel($actor)),
            ['objective_name' => $obj->name]);
    }

    public function objectiveAutoApproved(BscObjective $obj, User $actor): void
    {
        $this->notifyUser($obj->created_by, $actor, 'bsc_objective_approved_auto', 'bsc_objective', $obj->id,
            'Objective approved',
            sprintf('"%s" was approved automatically for %s.', $obj->name, $this->actorLabel($actor)),
            ['objective_name' => $obj->name], 'general');
    }

    public function objectiveApproved(BscObjective $obj, User $actor): void
    {
        $uid = $obj->submitted_by ?: $obj->created_by;
        $this->notifyUser($uid, $actor, 'bsc_objective_approved', 'bsc_objective', $obj->id,
            'Objective approved',
            sprintf('"%s" was approved by %s.', $obj->name, $this->actorLabel($actor)),
            ['objective_name' => $obj->name]);
    }

    public function objectiveRejected(BscObjective $obj, User $actor): void
    {
        $uid = $obj->submitted_by ?: $obj->created_by;
        $this->notifyUser($uid, $actor, 'bsc_objective_rejected', 'bsc_objective', $obj->id,
            'Objective rejected',
            sprintf('"%s" was rejected by %s.', $obj->name, $this->actorLabel($actor)),
            ['objective_name' => $obj->name]);
    }

    /** @param  array{name?: string, created_by?: int|null}  $snapshot */
    public function objectiveDeleted(array $snapshot, User $actor): void
    {
        $this->notifyUser($snapshot['created_by'] ?? null, $actor, 'bsc_objective_deleted', null, null,
            'Objective deleted',
            sprintf('"%s" was deleted by %s.', $snapshot['name'] ?? 'Objective', $this->actorLabel($actor)),
            ['objective_name' => $snapshot['name'] ?? null]);
    }

    // ── Action plans (same draft → pending → approved | rejected as objectives) ─

    public function actionPlanCreated(BscActionPlan $plan, User $actor): void
    {
        $label = $plan->action_id ?: ('#'.$plan->id);
        $st = $plan->approval_status ?? 'draft';
        if ($st === 'pending') {
            $this->notifyMany($this->approvers($actor), $actor, 'bsc_action_plan_pending', 'bsc_action_plan', $plan->id,
                'Action plan pending approval',
                sprintf('"%s" was submitted for approval by %s.', $label, $this->actorLabel($actor)),
                ['action_plan' => $label]);
        } elseif ($st === 'approved') {
            $this->notifyUser($plan->created_by, $actor, 'bsc_action_plan_approved_auto', 'bsc_action_plan', $plan->id,
                'Action plan approved',
                sprintf('"%s" was created and approved.', $label),
                ['action_plan' => $label], 'general');
        }
    }

    public function actionPlanSubmitted(BscActionPlan $plan, User $actor): void
    {
        if (($plan->approval_status ?? '') !== 'pending') {
            return;
        }
        $label = $plan->action_id ?: ('#'.$plan->id);
        $this->notifyMany($this->approvers($actor), $actor, 'bsc_action_plan_pending', 'bsc_action_plan', $plan->id,
            'Action plan pending approval',
            sprintf('"%s" was submitted for approval by %s.', $label, $this->actorLabel($actor)),
            ['action_plan' => $label]);
    }

    public function actionPlanAutoApproved(BscActionPlan $plan, User $actor): void
    {
        $label = $plan->action_id ?: ('#'.$plan->id);
        $this->notifyUser($plan->created_by, $actor, 'bsc_action_plan_approved_auto', 'bsc_action_plan', $plan->id,
            'Action plan approved',
            sprintf('"%s" was approved automatically for %s.', $label, $this->actorLabel($actor)),
            ['action_plan' => $label], 'general');
    }

    public function actionPlanApproved(BscActionPlan $plan, User $actor): void
    {
        $uid = $plan->submitted_by ?: $plan->created_by;
        $label = $plan->action_id ?: ('#'.$plan->id);
        $this->notifyUser($uid, $actor, 'bsc_action_plan_approved', 'bsc_action_plan', $plan->id,
            'Action plan approved',
            sprintf('"%s" was approved by %s.', $label, $this->actorLabel($actor)),
            ['action_plan' => $label]);
    }

    public function actionPlanRejected(BscActionPlan $plan, User $actor): void
    {
        $uid = $plan->submitted_by ?: $plan->created_by;
        $label = $plan->action_id ?: ('#'.$plan->id);
        $this->notifyUser($uid, $actor, 'bsc_action_plan_rejected', 'bsc_action_plan', $plan->id,
            'Action plan rejected',
            sprintf('"%s" was rejected by %s.', $label, $this->actorLabel($actor)),
            ['action_plan' => $label]);
    }

    /** @param  array{action_id?: string|null, created_by?: int|null}  $snapshot */
    public function actionPlanDeleted(array $snapshot, User $actor): void
    {
        $label = $snapshot['action_id'] ?? 'Action plan';
        $this->notifyUser($snapshot['created_by'] ?? null, $actor, 'bsc_action_plan_deleted', null, null,
            'Action plan deleted',
            sprintf('"%s" was deleted by %s.', $label, $this->actorLabel($actor)),
            ['action_plan' => $label]);
    }

    // ── KPIs (definition + measurements) ──────────────────────────────────

    public function kpiCreated(BscKpi $kpi, User $actor): void
    {
        if ($kpi->status === 'pending') {
            $this->notifyMany($this->approvers($actor), $actor, 'bsc_kpi_pending', 'bsc_kpi', $kpi->id,
                'KPI pending approval',
                sprintf('"%s" was submitted for approval by %s.', $kpi->name, $this->actorLabel($actor)),
                ['kpi_name' => $kpi->name]);
        } elseif ($kpi->status === 'approved') {
            $this->notifyUser($kpi->created_by, $actor, 'bsc_kpi_approved_auto', 'bsc_kpi', $kpi->id,
                'KPI approved',
                sprintf('"%s" was created and approved.', $kpi->name),
                ['kpi_name' => $kpi->name], 'general');
        }
    }

    public function kpiUpdated(BscKpi $kpi, User $actor): void
    {
        $this->notifyUser($kpi->created_by, $actor, 'bsc_kpi_updated', 'bsc_kpi', $kpi->id,
            'KPI updated',
            sprintf('"%s" was updated by %s.', $kpi->name, $this->actorLabel($actor)),
            ['kpi_name' => $kpi->name], 'general');
    }

    public function kpiSubmitted(BscKpi $kpi, User $actor): void
    {
        if ($kpi->status !== 'pending') {
            return;
        }
        $this->notifyMany($this->approvers($actor), $actor, 'bsc_kpi_pending', 'bsc_kpi', $kpi->id,
            'KPI pending approval',
            sprintf('"%s" was submitted for approval by %s.', $kpi->name, $this->actorLabel($actor)),
            ['kpi_name' => $kpi->name]);
    }

    public function kpiAutoApproved(BscKpi $kpi, User $actor): void
    {
        $this->notifyUser($kpi->created_by, $actor, 'bsc_kpi_approved_auto', 'bsc_kpi', $kpi->id,
            'KPI approved',
            sprintf('"%s" was approved automatically for %s.', $kpi->name, $this->actorLabel($actor)),
            ['kpi_name' => $kpi->name], 'general');
    }

    public function kpiApproved(BscKpi $kpi, User $actor): void
    {
        $uid = $kpi->submitted_by ?: $kpi->created_by;
        $this->notifyUser($uid, $actor, 'bsc_kpi_approved', 'bsc_kpi', $kpi->id,
            'KPI approved',
            sprintf('"%s" was approved by %s.', $kpi->name, $this->actorLabel($actor)),
            ['kpi_name' => $kpi->name]);
    }

    public function kpiRejected(BscKpi $kpi, User $actor): void
    {
        $uid = $kpi->submitted_by ?: $kpi->created_by;
        $this->notifyUser($uid, $actor, 'bsc_kpi_rejected', 'bsc_kpi', $kpi->id,
            'KPI rejected',
            sprintf('"%s" was rejected by %s.', $kpi->name, $this->actorLabel($actor)),
            ['kpi_name' => $kpi->name]);
    }

    /** @param  array{name?: string, created_by?: int|null}  $snapshot */
    public function kpiDeleted(array $snapshot, User $actor): void
    {
        $this->notifyUser($snapshot['created_by'] ?? null, $actor, 'bsc_kpi_deleted', null, null,
            'KPI deleted',
            sprintf('"%s" was deleted by %s.', $snapshot['name'] ?? 'KPI', $this->actorLabel($actor)),
            ['kpi_name' => $snapshot['name'] ?? null]);
    }

    public function kpiMeasurementsSubmitted(BscKpi $kpi, User $actor): void
    {
        if (($kpi->measurements_status ?? '') !== 'pending') {
            return;
        }
        $this->notifyMany($this->approvers($actor), $actor, 'bsc_kpi_meas_pending', 'bsc_kpi', $kpi->id,
            'Measurements pending approval',
            sprintf('Measurements for "%s" were submitted by %s.', $kpi->name, $this->actorLabel($actor)),
            ['kpi_name' => $kpi->name]);
    }

    public function kpiMeasurementsAutoApproved(BscKpi $kpi, User $actor): void
    {
        $this->notifyUser($kpi->created_by, $actor, 'bsc_kpi_meas_approved_auto', 'bsc_kpi', $kpi->id,
            'Measurements approved',
            sprintf('Measurements for "%s" were approved automatically.', $kpi->name),
            ['kpi_name' => $kpi->name], 'general');
    }

    public function kpiMeasurementsApproved(BscKpi $kpi, User $actor): void
    {
        $uid = $kpi->measurements_submitted_by ?: $kpi->created_by;
        $this->notifyUser($uid, $actor, 'bsc_kpi_meas_approved', 'bsc_kpi', $kpi->id,
            'Measurements approved',
            sprintf('Measurements for "%s" were approved by %s.', $kpi->name, $this->actorLabel($actor)),
            ['kpi_name' => $kpi->name]);
    }

    public function kpiMeasurementsRejected(BscKpi $kpi, User $actor): void
    {
        $uid = $kpi->measurements_submitted_by ?: $kpi->created_by;
        $this->notifyUser($uid, $actor, 'bsc_kpi_meas_rejected', 'bsc_kpi', $kpi->id,
            'Measurements rejected',
            sprintf('Measurements for "%s" were rejected by %s.', $kpi->name, $this->actorLabel($actor)),
            ['kpi_name' => $kpi->name]);
    }
}
