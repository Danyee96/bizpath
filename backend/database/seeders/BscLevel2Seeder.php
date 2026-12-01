<?php

namespace Database\Seeders;

use App\Models\BalancedScorecard;
use App\Models\BscKpi;
use App\Models\BscObjective;
use Illuminate\Database\Seeder;

/**
 * Level 2 — Subsidiary: cascaded Financial objective + KPIs under Energy Services Subsidiary.
 *
 * Runs {@see BscLevel1Seeder} first if the holding cascade objective is missing.
 *
 * `php artisan db:seed --class=BscLevel2Seeder`
 */
class BscLevel2Seeder extends Seeder
{
    public const SUBSIDIARY_NAME = 'Energy Services Subsidiary';

    public const SUBSIDIARY_OBJECTIVE_NAME = 'Objective — Subsidiary (Financial cascade)';

    public function run(): void
    {
        if (! BalancedScorecard::where('name', 'BizPath Holding')->whereNull('parent_id')->exists()) {
            $this->call(BalancedScorecardSeeder::class);
        }

        $holding = BalancedScorecard::where('name', 'BizPath Holding')->whereNull('parent_id')->firstOrFail();

        $subsidiary = BalancedScorecard::where('name', self::SUBSIDIARY_NAME)->where('parent_id', $holding->id)->first();
        if (! $subsidiary) {
            $this->call(BalancedScorecardSeeder::class);
            $subsidiary = BalancedScorecard::where('name', self::SUBSIDIARY_NAME)->where('parent_id', $holding->id)->firstOrFail();
        }

        if (! BscObjective::where('balanced_scorecard_id', $holding->id)->where('name', BscLevel1Seeder::HOLDING_OBJECTIVE_NAME)->exists()) {
            $this->call(BscLevel1Seeder::class);
        }

        $holdingObjective = BscObjective::where('balanced_scorecard_id', $holding->id)
            ->where('name', BscLevel1Seeder::HOLDING_OBJECTIVE_NAME)
            ->firstOrFail();

        $objective = BscObjective::updateOrCreate(
            ['balanced_scorecard_id' => $subsidiary->id, 'name' => self::SUBSIDIARY_OBJECTIVE_NAME],
            [
                'description'         => 'Financial objective cascaded from the holding (Level 2 — subsidiary).',
                'perspective'         => 'Financial',
                'parent_objective_id' => $holdingObjective->id,
            ]
        );

        $kpis = [
            [
                'name'        => 'KPI 1 — Subsidiary',
                'description' => 'Primary seeded KPI on the subsidiary scorecard.',
                'weight'      => 40,
                'baseline'    => 5,
                'final_target'=> 18,
            ],
            [
                'name'        => 'KPI 2 — Subsidiary',
                'description' => 'Secondary seeded KPI on the subsidiary scorecard.',
                'weight'      => 30,
                'baseline'    => 6,
                'final_target'=> 15,
            ],
        ];

        $periodTargets = [
            ['period' => 'q1_q1', 'label' => 'Q1', 'target' => 8, 'actual' => null],
            ['period' => 'q2_q2', 'label' => 'Q2', 'target' => 10, 'actual' => null],
            ['period' => 'q3_q3', 'label' => 'Q3', 'target' => 12, 'actual' => null],
            ['period' => 'q4_q4', 'label' => 'Q4', 'target' => 14, 'actual' => null],
        ];

        foreach ($kpis as $row) {
            BscKpi::updateOrCreate(
                ['bsc_objective_id' => $objective->id, 'name' => $row['name']],
                [
                    'description'           => $row['description'],
                    'kpi_type'              => 'higher_is_better',
                    'measurement_frequency' => 'Quarterly',
                    'unit_of_measurement'   => 'Percentage',
                    'weight'                => $row['weight'],
                    'baseline'              => $row['baseline'],
                    'final_target'          => $row['final_target'],
                    'period_targets'        => $periodTargets,
                    'quarter_scores'        => [],
                ]
            );
        }

        $this->command?->info(sprintf(
            'BSC Level 2 (Subsidiary): %s — cascade objective + KPI 1 / KPI 2 — Subsidiary.',
            self::SUBSIDIARY_NAME
        ));
    }
}
