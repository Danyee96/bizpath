<?php

namespace Database\Seeders;

use App\Models\BalancedScorecard;
use App\Models\BscKpi;
use App\Models\BscObjective;
use Illuminate\Database\Seeder;

/**
 * Level 1 — Holding: cascaded demo Financial objective + KPIs on BizPath Holding.
 * Requires {@see BalancedScorecardSeeder} (run {@see DatabaseSeeder} order).
 */
class BscLevel1Seeder extends Seeder
{
    public const HOLDING_OBJECTIVE_NAME = 'Objective — Holding (Financial cascade)';

    public function run(): void
    {
        // No demo objectives or KPIs seeded — users create their own via the UI.
        $this->command?->info('BscLevel1Seeder: skipped (no demo data).');
    }
}
