<?php

namespace Database\Seeders;

use App\Models\BalancedScorecard;
use App\Models\BscObjective;
use App\Models\BscKpi;
use Illuminate\Database\Seeder;

class BscObjectivesAndKpisSeeder extends Seeder
{
    public function run(): void
    {
        // No demo objectives or KPIs seeded — users create their own via the UI.
        $this->command?->info('BscObjectivesAndKpisSeeder: skipped (no demo data).');
    }
}
