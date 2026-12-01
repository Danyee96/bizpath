<?php

namespace Database\Seeders;

use App\Models\BalancedScorecard;
use App\Models\User;
use Illuminate\Database\Seeder;

/**
 * Assigns primary BSC units for row-level data scope (non–Super Admin / OSM Manager / System Administrator).
 * OSM Analyst is omitted (no home unit): analysts use full-org data scope per {@see UserDataScopeService::accessibleBalancedScorecardIds()}.
 */
class UserScorecardScopeSeeder extends Seeder
{
    public function run(): void
    {
        $privilegedEmails = [
            'admin@bizpath.org',
            'manager@bizpath.org',
            'sysadmin@bizpath.org',
        ];

        User::query()->whereIn('email', $privilegedEmails)->update(['balanced_scorecard_unit_id' => null]);

        // Creator-only roles: no home unit — scope is by created scorecards only.
        User::query()->where('email', 'analyst@bizpath.org')->update(['balanced_scorecard_unit_id' => null]);

        $unit = BalancedScorecard::query()
            ->where('name', 'Energy Services Subsidiary')
            ->first();

        if (! $unit) {
            // Fall back to the root holding unit so scoped users still have a home unit.
            $unit = BalancedScorecard::query()
                ->whereNull('parent_id')
                ->first();
        }

        if (! $unit) {
            $this->command?->warn('UserScorecardScopeSeeder: No BSC unit found; skip scoped assignments.');

            return;
        }

        $restrictedEmails = [
            'coordinator@bizpath.org',
            'contributor@bizpath.org',
            'approver@bizpath.org',
            'executive@bizpath.org',
            'subsidiary@bizpath.org',
            'groupuser@bizpath.org',
        ];

        User::query()->whereIn('email', $restrictedEmails)->update([
            'balanced_scorecard_unit_id' => $unit->id,
        ]);

        $this->command?->info('User scorecard scope: privileged cleared; demo roles assigned Energy Services Subsidiary.');
    }
}
