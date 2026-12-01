<?php

namespace Database\Seeders;

use App\Models\BalancedScorecard;
use App\Models\BscKpi;
use App\Models\BscObjective;
use Illuminate\Database\Seeder;

/**
 * Level 3 — BU / SU: cascaded Financial objective + KPIs under Upstream BU (under Energy Services Subsidiary).
 *
 * Ensures holding → subsidiary chain exists (`php artisan db:seed --class=BscLevel3Seeder`).
 */
class BscLevel3Seeder extends Seeder
{
    /** Demo BU seeded under {@see BscLevel2Seeder::SUBSIDIARY_NAME}. */
    public const BU_NAME = 'Upstream BU';

    public const BU_OBJECTIVE_NAME = 'Objective — BU / SU (Financial cascade)';

    public function run(): void
    {
        if (! BalancedScorecard::where('name', 'BizPath Holding')->whereNull('parent_id')->exists()) {
            $this->call(BalancedScorecardSeeder::class);
        }

        $holding = BalancedScorecard::where('name', 'BizPath Holding')->whereNull('parent_id')->firstOrFail();

        $subsidiary = BalancedScorecard::where('name', BscLevel2Seeder::SUBSIDIARY_NAME)->where('parent_id', $holding->id)->first();
        if (! $subsidiary) {
            $this->call(BalancedScorecardSeeder::class);
            $subsidiary = BalancedScorecard::where('name', BscLevel2Seeder::SUBSIDIARY_NAME)->where('parent_id', $holding->id)->firstOrFail();
        }

        $bu = BalancedScorecard::where('name', self::BU_NAME)->where('parent_id', $subsidiary->id)->first();
        if (! $bu) {
            $this->call(BalancedScorecardSeeder::class);
            $bu = BalancedScorecard::where('name', self::BU_NAME)->where('parent_id', $subsidiary->id)->firstOrFail();
        }

        if (! BscObjective::where('balanced_scorecard_id', $subsidiary->id)->where('name', BscLevel2Seeder::SUBSIDIARY_OBJECTIVE_NAME)->exists()) {
            $this->call(BscLevel2Seeder::class);
        }

        $subsidiaryObjective = BscObjective::where('balanced_scorecard_id', $subsidiary->id)
            ->where('name', BscLevel2Seeder::SUBSIDIARY_OBJECTIVE_NAME)
            ->firstOrFail();

        $objective = BscObjective::updateOrCreate(
            ['balanced_scorecard_id' => $bu->id, 'name' => self::BU_OBJECTIVE_NAME],
            [
                'description'         => 'Financial objective cascaded from the subsidiary (Level 3 — BU / SU).',
                'perspective'         => 'Financial',
                'parent_objective_id' => $subsidiaryObjective->id,
            ]
        );

        $kpis = [
            [
                'name'        => 'KPI 1 — BU / SU',
                'description' => 'Primary seeded KPI on the business unit scorecard.',
                'weight'      => 38,
                'baseline'    => 4,
                'final_target'=> 16,
            ],
            [
                'name'        => 'KPI 2 — BU / SU',
                'description' => 'Secondary seeded KPI on the business unit scorecard.',
                'weight'      => 32,
                'baseline'    => 5,
                'final_target'=> 14,
            ],
        ];

        $periodTargets = [
            ['period' => 'q1_q1', 'label' => 'Q1', 'target' => 6, 'actual' => null],
            ['period' => 'q2_q2', 'label' => 'Q2', 'target' => 8, 'actual' => null],
            ['period' => 'q3_q3', 'label' => 'Q3', 'target' => 10, 'actual' => null],
            ['period' => 'q4_q4', 'label' => 'Q4', 'target' => 12, 'actual' => null],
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
            'BSC Level 3 (BU / SU): %s — cascade objective + KPI 1 / KPI 2 — BU / SU.',
            self::BU_NAME
        ));
    }
}
