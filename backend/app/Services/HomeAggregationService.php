<?php

namespace App\Services;

use App\Models\BalancedScorecard;
use App\Models\BscKpi;
use App\Models\InAppNotification;
use App\Models\User;
use Carbon\Carbon;

/**
 * Home dashboard payload: profile, BSC-focused stats, KPI tasks, alerts.
 */
class HomeAggregationService
{
    public function __construct(
        private DashboardAggregationService $dashboard,
        private UserDataScopeService $userDataScope,
    ) {}

    /**
     * @return array<string, mixed>
     */
    public function build(User $user): array
    {
        $now = Carbon::now();
        $periodSlug = $this->currentQuarterSlug($now);
        $prevSlug = $this->previousQuarterSlug($periodSlug);
        $periodKey = $this->mapSlugToPeriodKey($periodSlug);

        $currentDash = $this->dashboard->aggregate('executive', 'quarterly', $periodSlug, null, $user);
        $prevDash = $prevSlug
            ? $this->dashboard->aggregate('executive', 'quarterly', $prevSlug, null, $user)
            : null;

        $cs = $currentDash['summary'] ?? [];
        $ps = $prevDash['summary'] ?? [];

        $holdingCur = $cs['holding_score_value'] ?? null;
        $holdingPrev = $ps['holding_score_value'] ?? null;

        $subsCur = (int) ($cs['subsidiaries_on_track'] ?? 0);
        $subsPrev = (int) ($ps['subsidiaries_on_track'] ?? 0);

        $kpisCur = (int) ($cs['kpis_tracked'] ?? 0);
        $kpisPrev = (int) ($ps['kpis_tracked'] ?? 0);

        $objCur = (int) ($cs['objectives_count'] ?? 0);
        $objPrev = (int) ($ps['objectives_count'] ?? 0);

        $subsidiariesTotal = (int) ($cs['subsidiaries_total'] ?? BalancedScorecard::query()->where('level', 2)->count());

        $periodLabel = (string) (($currentDash['meta']['period_label'] ?? '') ?: $this->fallbackPeriodLabel($periodSlug));

        return [
            'profile' => $this->profilePayload($user),
            'welcome' => [
                'user_name' => $this->firstName($user),
                'period_label' => $periodLabel,
                'kpis_with_actuals' => $this->countKpisWithActualForPeriod($user, $periodKey),
                'pending_actuals' => $this->countOpenMeasurementTasks($user, $periodKey),
                'active_projects' => $subsidiariesTotal,
            ],
            'summary_stats' => [
                $this->statRow(
                    'home_summary_holding_score',
                    $holdingCur !== null ? sprintf('%.2f', round((float) $holdingCur, 2)) : '—',
                    $this->floatDeltaPctLabel($holdingCur, $holdingPrev)
                ),
                $this->statRow(
                    'home_summary_subsidiaries_on_track',
                    (string) $subsCur,
                    $this->intDeltaLabel($subsCur, $subsPrev)
                ),
                $this->statRow(
                    'home_summary_kpis_tracked',
                    (string) $kpisCur,
                    $this->intDeltaLabel($kpisCur, $kpisPrev)
                ),
                $this->statRow(
                    'home_summary_objectives',
                    (string) $objCur,
                    $this->intDeltaLabel($objCur, $objPrev)
                ),
            ],
            'tasks' => $this->buildKpiActualRows($user, $periodKey, $periodLabel, 10),
            'notifications' => $this->mergeHomeNotifications($user, $cs, $periodSlug),
        ];
    }

    /**
     * @return array{name: string, title: string, level: string, stats: list<array<string, mixed>>}
     */
    private function profilePayload(User $user): array
    {
        $roleName = $user->roles->first()?->name ?? 'Member';

        $joinedYear = $user->created_at
            ? Carbon::parse($user->created_at)->format('Y')
            : '—';

        $phone = $user->phone_formatted ?? $user->phone ?? '—';

        $scopeIds = $this->scopedSubtreeScorecardIds($user);
        $scorecardsActive = $scopeIds === []
            ? 0
            : BalancedScorecard::query()->whereIn('id', $scopeIds)->where('level', '>=', 2)->count();

        return [
            'name' => $user->full_name ?: ($user->email ?? 'User'),
            'title' => ucfirst(str_replace('_', ' ', (string) $roleName)),
            'level' => ucfirst(str_replace('_', ' ', (string) $roleName)),
            'stats' => [
                [
                    'label_key' => 'profile_stat_scorecards',
                    'value' => $scorecardsActive > 0 ? (string) $scorecardsActive : '—',
                    'value_suffix_key' => $scorecardsActive > 0 ? 'profile_suffix_active' : null,
                ],
                ['label_key' => 'profile_stat_joined', 'value' => $joinedYear],
                ['label_key' => 'profile_stat_email', 'value' => $user->email ?? '—'],
                ['label_key' => 'profile_stat_phone', 'value' => $phone],
            ],
        ];
    }

    private function firstName(User $user): string
    {
        $first = trim((string) ($user->first_name ?? ''));
        if ($first !== '') {
            return $first;
        }
        $full = trim((string) ($user->full_name ?? ''));
        if ($full !== '') {
            return explode(' ', $full)[0];
        }

        return explode('@', (string) ($user->email ?? 'User'))[0];
    }

    private function fallbackPeriodLabel(string $slug): string
    {
        if (preg_match('/^q([1-4])-(\d{4})$/', $slug, $m)) {
            return sprintf('Q%d %s', (int) $m[1], $m[2]);
        }

        return $slug;
    }

    private function countKpisWithActualForPeriod(User $user, string $periodKey): int
    {
        $scopeIds = $this->scopedSubtreeScorecardIds($user);
        if ($scopeIds === []) {
            return 0;
        }

        $kpis = BscKpi::query()
            ->whereHas('objective', fn ($q) => $q->whereIn('balanced_scorecard_id', $scopeIds))
            ->limit(600)
            ->get();

        $n = 0;
        foreach ($kpis as $kpi) {
            if ($this->hasActualForPeriod($kpi, $periodKey)) {
                $n++;
            }
        }

        return $n;
    }

    private function hasActualForPeriod(BscKpi $kpi, string $periodKey): bool
    {
        return ! $this->actualMissingForPeriod($kpi, $periodKey);
    }

    /**
     * KPI row missing actual for the active quarter period key.
     */
    private function countOpenMeasurementTasks(User $user, string $periodKey): int
    {
        $scopeIds = $this->scopedSubtreeScorecardIds($user);
        if ($scopeIds === []) {
            return 0;
        }

        $count = 0;
        $kpis = BscKpi::query()
            ->with(['objective'])
            ->whereHas('objective', fn ($q) => $q->whereIn('balanced_scorecard_id', $scopeIds))
            ->orderBy('name')
            ->limit(500)
            ->get();
        foreach ($kpis as $kpi) {
            if ($this->actualMissingForPeriod($kpi, $periodKey)) {
                $count++;
            }
        }

        return $count;
    }

    private function actualMissingForPeriod(BscKpi $kpi, string $periodKey): bool
    {
        $targets = $kpi->period_targets ?? [];
        $cell = collect($targets)->firstWhere('period', $periodKey);
        if ($cell === null) {
            return true;
        }
        $actual = $cell['actual'] ?? null;

        return $actual === null || $actual === '';
    }

    /**
     * KPI snapshot rows for the active quarter — matches dashboard executive scope (holding subtree).
     * Includes targets for the period even when actual is not entered yet (Actual / R÷T show "—").
     *
     * @return list<array<string, mixed>>
     */
    private function buildKpiActualRows(User $user, string $periodKey, string $periodLabelHuman, int $limit): array
    {
        $scopeIds = $this->scopedSubtreeScorecardIds($user);
        if ($scopeIds === []) {
            return [];
        }

        $candidates = [];
        $kpis = BscKpi::query()
            ->with(['objective.balancedScorecard'])
            ->whereHas('objective', fn ($q) => $q->whereIn('balanced_scorecard_id', $scopeIds))
            ->orderByDesc('updated_at')
            ->limit(500)
            ->get();

        foreach ($kpis as $kpi) {
            $targets = $kpi->period_targets ?? [];
            $cell = collect($targets)->firstWhere('period', $periodKey);

            // Same quarter slot logic as dashboard: need a row for this quarter or at least annual target fallback
            if ($cell === null && ($kpi->final_target === null || $kpi->final_target === '')) {
                continue;
            }

            $actualRaw = $cell['actual'] ?? null;
            $targetRaw = $cell !== null ? ($cell['target'] ?? null) : null;
            if ($targetRaw === null || $targetRaw === '') {
                $targetRaw = $kpi->final_target;
            }

            if (($targetRaw === null || $targetRaw === '') && ($actualRaw === null || $actualRaw === '')) {
                continue;
            }

            $hasActual = $actualRaw !== null && $actualRaw !== '';

            $ratio = ($hasActual && $targetRaw !== null && (float) $targetRaw != 0.0)
                ? round(((float) $actualRaw) / (float) $targetRaw, 2)
                : null;

            $objName = $kpi->objective?->name ?? '—';
            $unitName = $kpi->objective?->balancedScorecard?->name ?? '—';
            $sid = $kpi->objective?->balanced_scorecard_id;

            $perspective = trim((string) ($kpi->objective?->perspective ?? ''));
            if ($perspective === 'Customers') {
                $perspective = 'Customer';
            }

            $candidates[] = [
                'id' => $kpi->id,
                'title' => $kpi->name,
                'desc' => trim("$objName · $unitName"),
                'perspective' => $perspective !== '' ? $perspective : null,
                'baseline' => $this->formatHomeNumber($kpi->baseline),
                'annual_target' => $this->formatHomeNumber($kpi->final_target),
                'actual' => $this->formatHomeNumber($actualRaw),
                'target' => $this->formatHomeNumber($targetRaw),
                'ratio' => $ratio !== null ? sprintf('%.2f', $ratio) : '—',
                'period_label' => $periodLabelHuman,
                'balanced_scorecard_id' => $sid !== null ? (int) $sid : null,
                'has_actual' => $hasActual,
                'updated_at' => $kpi->updated_at?->toIso8601String() ?? '',
            ];
        }

        usort(
            $candidates,
            static function (array $a, array $b): int {
                $ha = ($a['has_actual'] ?? false) ? 1 : 0;
                $hb = ($b['has_actual'] ?? false) ? 1 : 0;
                if ($ha !== $hb) {
                    return $hb <=> $ha;
                }

                return strcmp($b['updated_at'] ?? '', $a['updated_at'] ?? '');
            },
        );

        return array_slice($candidates, 0, $limit);
    }

    /**
     * Scorecard subtree IDs visible to this user (holding-wide for privileged roles).
     *
     * @return list<int>
     */
    private function scopedSubtreeScorecardIds(User $user): array
    {
        $ids = $this->userDataScope->accessibleBalancedScorecardIds($user);
        if ($ids === null) {
            return $this->globalExecutiveSubtreeScorecardIds();
        }

        return $ids;
    }

    /**
     * Same subtree as dashboard executive tab (holding + all descendants).
     *
     * @return list<int>
     */
    private function globalExecutiveSubtreeScorecardIds(): array
    {
        $holding = BalancedScorecard::query()->whereNull('parent_id')->where('level', 1)->first();
        if (! $holding) {
            return [];
        }

        return $this->subtreeIdsIncludingRoot((int) $holding->id);
    }

    /**
     * @return list<int>
     */
    private function subtreeIdsIncludingRoot(int $rootId): array
    {
        $ids = [$rootId];
        $queue = [$rootId];
        while ($queue !== []) {
            $pid = (int) array_shift($queue);
            $children = BalancedScorecard::query()->where('parent_id', $pid)->pluck('id');
            foreach ($children as $cid) {
                $cid = (int) $cid;
                $ids[] = $cid;
                $queue[] = $cid;
            }
        }

        return array_values(array_unique($ids));
    }

    private function formatHomeNumber(float|int|string|null $n): string
    {
        if ($n === null || $n === '') {
            return '—';
        }
        $f = (float) $n;
        if (abs($f) >= 1000) {
            return number_format($f, 0, '.', ',');
        }

        return rtrim(rtrim(sprintf('%.2f', $f), '0'), '.');
    }

    /**
     * Workflow notifications from DB first (persist across refresh), then quarterly snapshot insights.
     *
     * @return list<array{id: string|int, title: string, desc: string, time: string, source?: string, event_type?: string}>
     */
    private function mergeHomeNotifications(User $user, array $summary, string $periodSlug): array
    {
        $workflow = $this->workflowNotificationsForUser($user, 14);
        $insights = $this->buildNotifications($summary, $periodSlug);

        return array_slice(array_merge($workflow, $insights), 0, 15);
    }

    /**
     * @return list<array{id: string, title: string, desc: string, time: string, source: string, event_type: string}>
     */
    private function workflowNotificationsForUser(User $user, int $limit): array
    {
        return InAppNotification::query()
            ->where('user_id', $user->id)
            ->whereNull('archived_at')
            ->orderByDesc('created_at')
            ->limit($limit)
            ->get()
            ->map(fn (InAppNotification $n) => [
                'id' => 'wf_'.$n->id,
                'title' => $n->title,
                'desc' => (string) ($n->body ?? ''),
                'time' => $n->created_at->diffForHumans(),
                'source' => 'workflow',
                'event_type' => $n->event_type,
            ])
            ->values()
            ->all();
    }

    /**
     * @param  array<string, mixed>  $summary
     * @return list<array{id: string|int, title: string, desc: string, time: string}>
     */
    private function buildNotifications(array $summary, string $periodSlug): array
    {
        $items = [];
        $id = 1;

        $atRisk = (int) ($summary['subsidiaries_at_risk'] ?? 0);
        if ($atRisk > 0) {
            $items[] = [
                'id' => $id++,
                'title' => 'Subsidiaries need attention',
                'desc' => sprintf('%d subsidiary unit(s) are below the on-track threshold for %s.', $atRisk, $periodSlug),
                'time' => 'Recently',
            ];
        }

        $ragRed = (int) ($summary['rag_red'] ?? 0);
        if ($ragRed > 0) {
            $items[] = [
                'id' => $id++,
                'title' => 'KPIs below target',
                'desc' => sprintf('%d KPI(s) are in the red zone for the current scoring window.', $ragRed),
                'time' => 'Recently',
            ];
        }

        $ragAmber = (int) ($summary['rag_amber'] ?? 0);
        if ($ragAmber > 0 && count($items) < 5) {
            $items[] = [
                'id' => $id++,
                'title' => 'Performance watch',
                'desc' => sprintf('%d KPI(s) are at risk — review targets vs actuals.', $ragAmber),
                'time' => 'Recently',
            ];
        }

        $kpisTracked = (int) ($summary['kpis_tracked'] ?? 0);
        $objCount = (int) ($summary['objectives_count'] ?? 0);
        if ($kpisTracked > 0 && count($items) < 5) {
            $items[] = [
                'id' => $id++,
                'title' => 'Portfolio overview',
                'desc' => sprintf('Tracking %d KPIs across %d objectives.', $kpisTracked, $objCount),
                'time' => 'Snapshot',
            ];
        }

        if ($items === []) {
            $items[] = [
                'id' => 1,
                'title' => 'All clear',
                'desc' => 'No critical alerts for the current quarter snapshot.',
                'time' => 'Today',
            ];
        }

        return array_slice($items, 0, 8);
    }

    /**
     * @return array{title_key: string, value: string, change: string, positive: bool}
     */
    private function statRow(string $titleKey, string $value, array $delta): array
    {
        return [
            'title_key' => $titleKey,
            'value' => $value,
            'change' => $delta['change'],
            'positive' => $delta['positive'],
        ];
    }

    /**
     * @return array{change: string, positive: bool}
     */
    private function floatDeltaPctLabel(?float $cur, ?float $prev): array
    {
        if ($cur === null || $prev === null || abs($prev) < 1e-6) {
            return ['change' => '—', 'positive' => true];
        }
        $pct = (($cur - $prev) / $prev) * 100;

        return [
            'change' => sprintf('%+.1f%%', round($pct, 1)),
            'positive' => $pct >= 0,
        ];
    }

    /**
     * @return array{change: string, positive: bool}
     */
    private function intDeltaLabel(int $cur, int $prev): array
    {
        $d = $cur - $prev;

        return [
            'change' => sprintf('%+d', $d),
            'positive' => $d >= 0,
        ];
    }

    private function currentQuarterSlug(Carbon $now): string
    {
        $month = (int) $now->format('n');
        $q = (int) ceil($month / 3);

        return sprintf('q%d-%s', $q, $now->format('Y'));
    }

    private function previousQuarterSlug(string $slug): ?string
    {
        if (! preg_match('/^q([1-4])-(\d{4})$/', $slug, $m)) {
            return null;
        }
        $q = (int) $m[1];
        $y = (int) $m[2];
        if ($q <= 1) {
            return sprintf('q4-%d', $y - 1);
        }

        return sprintf('q%d-%d', $q - 1, $y);
    }

    /** Matches DashboardAggregationService::mapPeriodSlugToKey inputs (q[1-4]-YYYY → qX_qX). */
    private function mapSlugToPeriodKey(string $slug): string
    {
        if (preg_match('/^q([1-4])-\d{4}$/', $slug, $m)) {
            return match ((int) $m[1]) {
                1 => 'q1_q1',
                2 => 'q2_q2',
                3 => 'q3_q3',
                4 => 'q4_q4',
                default => 'q3_q3',
            };
        }

        return 'q3_q3';
    }
}
