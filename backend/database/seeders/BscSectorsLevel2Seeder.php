<?php

namespace Database\Seeders;

use App\Models\BalancedScorecard;
use App\Models\BscKpi;
use App\Models\BscObjective;
use Illuminate\Database\Seeder;

/**
 * Seeds each Level 2 subsidiary under “BizPath Holding” with a cascaded Financial objective
 * (linked to the holding’s Financial objective) plus one KPI — full subsidiary coverage.
 *
 * Requires {@see BalancedScorecardSeeder} and {@see BscObjectivesAndKpisSeeder}.
 */
class BscSectorsLevel2Seeder extends Seeder
{
    public function run(): void
    {
        $holding = BalancedScorecard::where('name', 'BizPath Holding')->whereNull('parent_id')->first();
        if (! $holding) {
            $this->command?->warn('BscSectorsLevel2Seeder: BizPath Holding not found — skipped.');

            return;
        }

        $parentObjective = BscObjective::query()
            ->where('balanced_scorecard_id', $holding->id)
            ->where('name', 'Increase Revenue Generation')
            ->where('perspective', 'Financial')
            ->first();

        if (! $parentObjective) {
            $this->command?->warn('BscSectorsLevel2Seeder: Holding Financial objective “Increase Revenue Generation” not found — skipped.');

            return;
        }

        $subsidiaries = BalancedScorecard::query()
            ->where('parent_id', $holding->id)
            ->where('level', 2)
            ->orderBy('name')
            ->get();

        $periodTargets = [
            ['period' => 'q1_q1', 'label' => 'Q1', 'target' => 10, 'actual' => null],
            ['period' => 'q2_q2', 'label' => 'Q2', 'target' => 12, 'actual' => null],
            ['period' => 'q3_q3', 'label' => 'Q3', 'target' => 14, 'actual' => null],
            ['period' => 'q4_q4', 'label' => 'Q4', 'target' => 16, 'actual' => null],
        ];

        foreach ($subsidiaries as $subsidiary) {
            // Cascade demo chain uses this subsidiary in {@see BscLevel2Seeder}; skip duplicate objectives/KPIs here.
            if ($subsidiary->name === BscLevel2Seeder::SUBSIDIARY_NAME) {
                continue;
            }

            $objective = BscObjective::updateOrCreate(
                ['balanced_scorecard_id' => $subsidiary->id, 'name' => 'Financial cascade — '.$subsidiary->name],
                [
                    'description'         => 'Seeded cascaded Financial objective for '.$subsidiary->name.' (Level 2 — subsidiary).',
                    'perspective'         => 'Financial',
                    'parent_objective_id' => $parentObjective->id,
                ]
            );

            BscKpi::updateOrCreate(
                ['bsc_objective_id' => $objective->id, 'name' => 'KPI — '.$subsidiary->name.' (Subsidiary)'],
                [
                    'description'           => 'Demo KPI for subsidiary '.$subsidiary->name.'.',
                    'kpi_type'              => 'higher_is_better',
                    'measurement_frequency' => 'Quarterly',
                    'unit_of_measurement'   => 'Percentage',
                    'weight'                => 25,
                    'baseline'              => 5,
                    'final_target'          => 18,
                    'period_targets'        => $periodTargets,
                    'quarter_scores'        => [],
                ]
            );
        }

        $this->command?->info(sprintf(
            'BscSectorsLevel2Seeder: cascaded Financial objective + KPI for %d subsidiaries (Level 2).',
            $subsidiaries->count()
        ));
    }
}
