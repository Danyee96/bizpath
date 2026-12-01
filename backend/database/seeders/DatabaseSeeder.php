<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            RoleAndPermissionSeeder::class,
            BalancedScorecardSeeder::class,    // only BizPath Holding (L1)
            UserScorecardScopeSeeder::class,
            BscObjectivesAndKpisSeeder::class, // objectives + KPIs on holding
            BscLevel1Seeder::class,            // holding-level demo KPIs
            // BscSectorsLevel2Seeder::class   — disabled: no subsidiaries
            // BscLevel2Seeder::class          — disabled: no subsidiaries
            // BscLevel3Seeder::class          — disabled: no BU/SU
        ]);
    }
}
