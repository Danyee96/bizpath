<?php

namespace App\Services;

use App\Models\BalancedScorecard;
use App\Models\User;

/**
 * Row-level scope for performance data: Super Admin, OSM Manager, System Administrator,
 * and OSM Analyst see all balanced-scorecard/KPI rows for dashboards (null scope).
 *
 * Other roles see their {@see User::$balanced_scorecard_unit_id} subtree plus ancestor scorecard units
 * (parent chain to the root) so subsidiary/BU users can open parent units (e.g. holding) in the UI.
 *
 * Scorecards created by the user include the same ancestor chain so cascading objectives/KPIs can load parent data.
 *
 * Creator-only roles not listed above still scope by {@see UserDataScopeService::CREATOR_ONLY_SCORECARD_ROLE_NAMES}.
 */
final class UserDataScopeService
{
    /** @var list<string> */
    public const UNRESTRICTED_ROLE_NAMES = [
        'Super Admin',
        'OSM Manager',
        'System Administrator',
    ];

    /** @var list<string> Roles used by BSC create/store branching ({@see BalancedScorecardController::store}); listing/API scope uses {@see accessibleBalancedScorecardIds()}. */
    public const CREATOR_ONLY_SCORECARD_ROLE_NAMES = [
        'OSM Analyst',
    ];

    /**
     * When {@see User::$balanced_scorecard_unit_id} is unset, mirror {@see UserScorecardScopeSeeder}
     * so entity coordinators still get a demo subtree (avoids empty scope / 403 on all units).
     *
     * @var list<string>
     */
    public const ENTITY_COORDINATOR_ROLE_NAMES = [
        'Performance Coordinator',
        'Power User (BU/SU/Subsidiary)',
    ];

    /** @see UserScorecardScopeSeeder */
    private const DEMO_SCOPED_SUBSIDIARY_NAME = 'Energy Services Subsidiary';

    private function normalizeIdList(array $ids): array
    {
        return array_values(array_unique(array_map(static fn ($id) => (int) $id, $ids)));
    }

    /** Resolves {@see User::$balanced_scorecard_unit_id} only when the row exists (avoids stale FK empty ancestor lists). */
    private function effectiveHomeBalancedScorecardId(User $user): ?int
    {
        if (! $user->balanced_scorecard_unit_id) {
            return null;
        }

        $id = (int) $user->balanced_scorecard_unit_id;

        return BalancedScorecard::query()->whereKey($id)->exists() ? $id : null;
    }

    /**
     * Demo POC scope when the user has no valid home unit and no created scorecards (or prior branches skipped).
     *
     * @param  bool  $creatorRootsEmpty  Whether the user has zero scorecards with {@see BalancedScorecard::$created_by} set.
     */
    private function shouldApplyDemoEnergyServicesScope(User $user, bool $creatorRootsEmpty): bool
    {
        if ($this->usesCreatorOnlyScorecardScope($user)) {
            return false;
        }

        if ($this->effectiveHomeBalancedScorecardId($user) !== null) {
            return false;
        }

        $user->loadMissing('roles');

        if ($user->can('edit scorecards') || $user->can('approve scorecards')) {
            return true;
        }

        if ($user->roles->contains(
            fn ($role) => in_array($role->name, self::ENTITY_COORDINATOR_ROLE_NAMES, true)
        )) {
            return true;
        }

        return $creatorRootsEmpty && $user->can('view scorecards');
    }

    private function scopeForEnergyServicesDemo(): array
    {
        $unit = BalancedScorecard::query()
            ->where('name', self::DEMO_SCOPED_SUBSIDIARY_NAME)
            ->first();

        if (! $unit) {
            return [];
        }

        $home = (int) $unit->id;

        return $this->normalizeIdList(array_merge(
            $this->ancestorIdsUpToRoot($home),
            $this->subtreeIdsIncludingRoot($home)
        ));
    }

    public function hasUnrestrictedDataAccess(User $user): bool
    {
        $user->loadMissing('roles');

        return $user->roles->contains(
            fn ($role) => in_array($role->name, self::UNRESTRICTED_ROLE_NAMES, true)
        );
    }

    /**
     * Whether BSC rows are limited to units the user created (and their descendants), not {@see User::$balanced_scorecard_unit_id}.
     */
    public function usesCreatorOnlyScorecardScope(User $user): bool
    {
        $user->loadMissing('roles');

        return $user->roles->contains(
            fn ($role) => in_array($role->name, self::CREATOR_ONLY_SCORECARD_ROLE_NAMES, true)
        );
    }

    /**
     * For unrestricted users returns null (no WHERE filter).
     * For home-unit users: ancestor scorecard IDs (parent chain) plus the home unit subtree.
     * For creator fallbacks: scorecards created by the user, their ancestors (parents to root), and descendants.
     *
     * @return list<int>|null
     */
    public function accessibleBalancedScorecardIds(User $user): ?array
    {
        if ($this->hasUnrestrictedDataAccess($user)) {
            return null;
        }

        $user->loadMissing('roles');

        // Full hierarchy for dashboards / KPI views — seeded units are rarely created_by the analyst user.
        if ($user->roles->contains(fn ($role) => $role->name === 'OSM Analyst')) {
            return null;
        }

        $effectiveHome = $this->effectiveHomeBalancedScorecardId($user);

        if (! $this->usesCreatorOnlyScorecardScope($user) && $effectiveHome !== null) {
            return $this->normalizeIdList(array_merge(
                $this->ancestorIdsUpToRoot($effectiveHome),
                $this->subtreeIdsIncludingRoot($effectiveHome)
            ));
        }

        $roots = BalancedScorecard::query()
            ->where('created_by', $user->id)
            ->pluck('id');

        if ($roots->isNotEmpty()) {
            $ids = [];
            foreach ($roots as $rid) {
                $rid = (int) $rid;
                $ids = array_merge(
                    $ids,
                    $this->ancestorIdsUpToRoot($rid),
                    $this->subtreeIdsIncludingRoot($rid)
                );
            }

            return $this->normalizeIdList($ids);
        }

        if ($this->shouldApplyDemoEnergyServicesScope($user, true)) {
            $demo = $this->scopeForEnergyServicesDemo();
            if ($demo !== []) {
                return $demo;
            }
        }

        return [];
    }

    public function ensureBalancedScorecardAccessible(User $user, int $balancedScorecardId): bool
    {
        $accessible = $this->accessibleBalancedScorecardIds($user);

        if ($accessible === null) {
            return true;
        }

        $bid = (int) $balancedScorecardId;

        foreach ($accessible as $id) {
            if ((int) $id === $bid) {
                return true;
            }
        }

        return false;
    }

    /**
     * @return list<int>
     */
    public function subtreeIdsIncludingRoot(int $rootId): array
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

    /**
     * Parent IDs from $unitId up to the root (does not include $unitId).
     *
     * @return list<int>
     */
    public function ancestorIdsUpToRoot(int $unitId): array
    {
        $ids = [];
        $row = BalancedScorecard::query()->find($unitId);

        while ($row && $row->parent_id) {
            $pid = (int) $row->parent_id;
            $ids[] = $pid;
            $row = BalancedScorecard::query()->find($pid);
        }

        return $ids;
    }
}
