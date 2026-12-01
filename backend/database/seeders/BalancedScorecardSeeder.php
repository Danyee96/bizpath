<?php

namespace Database\Seeders;

use App\Models\BalancedScorecard;
use Illuminate\Database\Seeder;

/**
 * Hierarchy (max depth 3):
 * - Level 1 — Holding (group parent company)
 * - Level 2 — Subsidiary (operating companies under the holding)
 * - Level 3 — BU / SU (business units or sub-units under a subsidiary)
 */
class BalancedScorecardSeeder extends Seeder
{
    public function run(): void
    {
        $holding = BalancedScorecard::updateOrCreate(
            ['name' => 'BizPath Holding', 'parent_id' => null],
            ['level' => 1]
        );

        $this->command?->info('Balanced Scorecards seeded: 1 holding (BizPath Holding, L1). No subsidiaries or BU/SU seeded.');
    }
}
