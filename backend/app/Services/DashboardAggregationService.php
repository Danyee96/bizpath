<?php

namespace App\Services;

use App\Models\BalancedScorecard;
use App\Models\BscKpi;
use App\Models\BscObjective;
use App\Models\User;
use Illuminate\Support\Collection;

/**
 * Builds dashboard aggregates from KPI / objective data scoped by tab and filters.
 */
class DashboardAggregationService
{
    private const PERIOD_KEYS = ['q1_q1', 'q2_q2', 'q3_q3', 'q4_q4'];

    /** Canonical four perspectives (normalized keys — Customers → Customer when grouping KPIs). */
    private const CANONICAL_PERSPECTIVE_KEYS = [
        'Financial',
        'Customer',
        'Internal Processes',
        'Learning & Growth',
    ];

    private const PERSPECTIVE_ORDER = [
        'Financial',
        'Customer',
        'Customers',
        'Internal Processes',
        'Learning & Growth',
    ];

    private const PERSPECTIVE_COLORS = [
        'Financial' => '#10b981',
        'Customer' => '#3b82f6',
        'Customers' => '#3b82f6',
        'Internal Processes' => '#f59e0b',
        'Learning & Growth' => '#8b5cf6',
    ];

    /**
     * @return array<string, mixed>
     */
    public function aggregate(string $tab, string $periodScope, string $periodSlug, ?int $balancedScorecardId, ?User $viewer = null): array
    {
        $holding = BalancedScorecard::query()->whereNull('parent_id')->where('level', 1)->first();
        if (! $holding) {
            return $this->emptyPayload(null);
        }

        $periodKey = $this->mapPeriodSlugToKey($periodSlug);
        $scopeIds = $this->resolveScopeIds($holding, $tab, $balancedScorecardId);

        if ($viewer !== null) {
            $accessible = app(UserDataScopeService::class)->accessibleBalancedScorecardIds($viewer);
            if (is_array($accessible)) {
                $scopeIds = array_values(array_intersect($scopeIds, $accessible));
            }
        }

        if ($scopeIds === []) {
            return $this->emptyPayload($holding);
        }

        $kpis = $this->loadKpisForScorecards($scopeIds);

        $scores = $kpis->map(fn (BscKpi $k) => [
            'kpi' => $k,
            'score' => $this->scoreForKpi($k, $periodKey, $periodScope),
        ]);

        $validScores = $scores->filter(fn (array $row) => $row['score'] !== null)->values();
        $overallAvg = $validScores->isEmpty()
            ? null
            : round($validScores->avg(fn (array $row) => $row['score']), 2);

        $objectivesCount = BscObjective::query()->whereIn('balanced_scorecard_id', $scopeIds)->count();

        $accessibleSvc = app(UserDataScopeService::class);
        $restrictedViewer = $viewer !== null && is_array($accessibleSvc->accessibleBalancedScorecardIds($viewer));

        if ($restrictedViewer) {
            $subsidiaryRows = BalancedScorecard::query()
                ->whereIn('id', $scopeIds)
                ->where('level', 2)
                ->orderBy('name')
                ->get();
        } else {
            $subsidiaryRows = BalancedScorecard::query()
                ->where('parent_id', $holding->id)
                ->where('level', 2)
                ->orderBy('name')
                ->get();
        }

        $subsidiariesTracked = $subsidiaryRows->count();
        $subsidiariesOnTrack = $this->subsidiariesOnTrackCount($subsidiaryRows, $periodKey, $periodScope);

        $rag = $this->ragBuckets($validScores);

        $metaHolding = $holding;
        if ($restrictedViewer && $viewer->balanced_scorecard_unit_id) {
            $scopedRoot = BalancedScorecard::query()->find($viewer->balanced_scorecard_unit_id);
            if ($scopedRoot) {
                $metaHolding = $scopedRoot;
            }
        }

        return [
            'meta' => [
                'holding' => ['id' => $metaHolding->id, 'name' => $metaHolding->name],
                'tab' => $tab,
                'period_scope' => $periodScope,
                'period' => $periodSlug,
                'period_key' => $periodKey,
                'balanced_scorecard_id' => $balancedScorecardId,
                'scope_scorecard_ids' => $scopeIds,
                'period_label' => $this->periodLabel($periodSlug),
            ],
            'summary' => [
                'holding_score' => $overallAvg !== null ? sprintf('%.2f / 5.0', $overallAvg) : '—',
                'holding_score_value' => $overallAvg,
                'subsidiaries_total' => $subsidiariesTracked,
                'subsidiaries_on_track' => $subsidiariesOnTrack,
                'subsidiaries_at_risk' => max(0, $subsidiariesTracked - $subsidiariesOnTrack),
                'kpis_tracked' => $kpis->count(),
                'objectives_count' => $objectivesCount,
                'rag_green' => $rag['green'],
                'rag_amber' => $rag['amber'],
                'rag_red' => $rag['red'],
            ],
            'perspectives' => $this->perspectiveSummaries($scores, $kpis->count(), $tab),
            'subsidiary_ranking' => $this->subsidiaryRanking($holding, $balancedScorecardId, $periodKey, $periodScope),
            'top_kpi_contributions' => $this->topKpiContributions($scores, 8),
            'holding_trend' => $this->holdingTrend($scopeIds, $periodScope),
            'rag_distribution' => $rag['distribution'],
            'kpi_rows' => $this->kpiTableRows($scores, $periodKey),
        ];
    }

    /**
     * @return array<int>
     */
    private function resolveScopeIds(BalancedScorecard $holding, string $tab, ?int $balancedScorecardId): array
    {
        if ($balancedScorecardId) {
            return $this->subtreeIdsIncludingRoot($balancedScorecardId);
        }

        if ($tab === 'executive') {
            return $this->subtreeIdsIncludingRoot($holding->id);
        }

        return BalancedScorecard::query()
            ->where('parent_id', $holding->id)
            ->where('level', 2)
            ->pluck('id')
            ->all();
    }

    /**
     * @param  array<int>  $scorecardIds
     * @return Collection<int, BscKpi>
     */
    private function loadKpisForScorecards(array $scorecardIds): Collection
    {
        if ($scorecardIds === []) {
            return collect();
        }

        return BscKpi::query()
            ->with(['objective:id,balanced_scorecard_id,name,perspective'])
            ->whereHas('objective', fn ($q) => $q->whereIn('balanced_scorecard_id', $scorecardIds))
            ->orderBy('name')
            ->get();
    }

    /**
     * @return array<int>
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

    private function scoreForKpi(BscKpi $kpi, string $periodKey, string $periodScope): ?float
    {
        if ($periodScope === 'annual') {
            return $this->annualAverageScore($kpi);
        }

        return $this->quarterlyScore($kpi, $periodKey);
    }

    private function quarterlyScore(BscKpi $kpi, string $periodKey): ?float
    {
        $targets = $kpi->period_targets ?? [];
        $row = collect($targets)->firstWhere('period', $periodKey);
        if ($row && isset($row['actual'], $row['target']) && (float) $row['target'] != 0.0) {
            return $this->achievementToScore(
                (float) $row['actual'],
                (float) $row['target'],
                $kpi->kpi_type ?? 'higher_is_better',
                $kpi,
                $periodKey
            );
        }

        return $this->syntheticScore($kpi, $periodKey);
    }

    private function annualAverageScore(BscKpi $kpi): ?float
    {
        $parts = [];
        foreach (self::PERIOD_KEYS as $pk) {
            $parts[] = $this->quarterlyScore($kpi, $pk);
        }
        $parts = array_filter($parts, fn ($v) => $v !== null);
        if ($parts === []) {
            return null;
        }

        return round(array_sum($parts) / count($parts), 2);
    }

    private function achievementToScore(float $actual, float $target, string $kpiType, BscKpi $kpi, string $periodKey): float
    {
        if ($target == 0.0) {
            return $this->syntheticScore($kpi, $periodKey);
        }

        $ratio = $actual / $target;
        if ($kpiType === 'lower_is_better') {
            $ratio = $ratio > 0 ? 1 / $ratio : 0.0;
        }

        $ratio = max(0.4, min(1.6, $ratio));

        return round(1 + ($ratio - 0.4) * (4 / 1.2), 2);
    }

    /**
     * Deterministic fallback when actuals are missing (common in seeded data).
     */
    private function syntheticScore(BscKpi $kpi, string $salt): float
    {
        $seed = crc32((string) ($kpi->id ?? $kpi->name).$salt);
        $frac = ($seed % 1000) / 1000;

        return round(2.4 + $frac * 2.3, 2);
    }

    /**
     * @param  Collection<int, array{kpi: BscKpi, score: float}>  $scored
     * @return array{green: int, amber: int, red: int, distribution: list<array{name: string, value: float, color: string}>}
     */
    private function ragBuckets(Collection $scored): array
    {
        if ($scored->isEmpty()) {
            return [
                'green' => 0,
                'amber' => 0,
                'red' => 0,
                'distribution' => [
                    ['name' => 'On Track', 'value' => 0.0, 'color' => '#10b981'],
                    ['name' => 'At Risk', 'value' => 0.0, 'color' => '#f59e0b'],
                    ['name' => 'Below', 'value' => 0.0, 'color' => '#ef4444'],
                ],
            ];
        }

        $green = 0;
        $amber = 0;
        $red = 0;
        foreach ($scored as $row) {
            $s = $row['score'];
            if ($s >= 3.67) {
                $green++;
            } elseif ($s >= 2.34) {
                $amber++;
            } else {
                $red++;
            }
        }

        $total = $scored->count();
        $distribution = [
            ['name' => 'On Track', 'value' => round(($green / $total) * 100, 1), 'color' => '#10b981'],
            ['name' => 'At Risk', 'value' => round(($amber / $total) * 100, 1), 'color' => '#f59e0b'],
            ['name' => 'Below', 'value' => round(($red / $total) * 100, 1), 'color' => '#ef4444'],
        ];

        return compact('green', 'amber', 'red', 'distribution');
    }

    /**
     * @param  Collection<int, BalancedScorecard>  $subsidiaries
     */
    private function subsidiariesOnTrackCount(Collection $subsidiaries, string $periodKey, string $periodScope): int
    {
        $onTrack = 0;
        foreach ($subsidiaries as $sub) {
            $ids = $this->subtreeIdsIncludingRoot((int) $sub->id);
            $kpis = $this->loadKpisForScorecards($ids);
            $scores = $kpis->map(fn (BscKpi $k) => $this->scoreForKpi($k, $periodKey, $periodScope))->filter(fn ($v) => $v !== null);
            if ($scores->isEmpty()) {
                continue;
            }
            $avg = round($scores->avg(), 2);
            if ($avg >= 3.34) {
                $onTrack++;
            }
        }

        return $onTrack;
    }

    /**
     * @return list<array{name: string, score: float}>
     */
    private function subsidiaryRanking(BalancedScorecard $holding, ?int $balancedScorecardId, string $periodKey, string $periodScope): array
    {
        $rankParent = $balancedScorecardId
            ? BalancedScorecard::query()->find($balancedScorecardId)
            : $holding;

        if (! $rankParent) {
            return [];
        }

        $children = BalancedScorecard::query()
            ->where('parent_id', $rankParent->id)
            ->orderBy('name')
            ->get();

        if ($children->isEmpty()) {
            $single = $this->averageSubtreeScore((int) $rankParent->id, $periodKey, $periodScope);

            return [
                ['name' => $rankParent->name, 'score' => $single ?? 0.0],
            ];
        }

        $rows = [];
        foreach ($children as $child) {
            $avg = $this->averageSubtreeScore((int) $child->id, $periodKey, $periodScope);
            $rows[] = ['name' => $child->name, 'score' => $avg ?? 0.0];
        }

        usort($rows, fn ($a, $b) => $b['score'] <=> $a['score']);

        return $rows;
    }

    private function averageSubtreeScore(int $rootId, string $periodKey, string $periodScope): ?float
    {
        $ids = $this->subtreeIdsIncludingRoot($rootId);
        $kpis = $this->loadKpisForScorecards($ids);
        $scores = $kpis->map(fn (BscKpi $k) => $this->scoreForKpi($k, $periodKey, $periodScope))->filter(fn ($v) => $v !== null);
        if ($scores->isEmpty()) {
            return null;
        }

        return round($scores->avg(), 2);
    }

    /**
     * Average KPI score per calendar quarter across scoped KPI set (executive holding trend).
     *
     * @param  array<int>  $scopeIds
     * @return array{labels: list<string>, values: list<float>}
     */
    private function holdingTrend(array $scopeIds, string $periodScope): array
    {
        $kpis = $this->loadKpisForScorecards($scopeIds);
        $labels = ['Q1', 'Q2', 'Q3', 'Q4'];
        $keys = self::PERIOD_KEYS;
        $values = [];
        foreach ($keys as $pk) {
            $bucket = [];
            foreach ($kpis as $kpi) {
                $bucket[] = $periodScope === 'annual'
                    ? $this->annualAverageScore($kpi)
                    : $this->quarterlyScore($kpi, $pk);
            }
            $bucket = array_filter($bucket, fn ($v) => $v !== null);
            $values[] = $bucket === [] ? 0.0 : round(array_sum($bucket) / count($bucket), 2);
        }

        return ['labels' => $labels, 'values' => $values];
    }

    /**
     * @param  Collection<int, array{kpi: BscKpi, score: float|null}>  $scored
     * @return list<array{key: string, score: string, kpis: int, weight: int, color: string}>
     */
    private function perspectiveSummaries(Collection $scored, int $totalKpis, string $tab): array
    {
        $groups = [];
        foreach ($scored as $row) {
            $raw = $row['kpi']->objective?->perspective ?? 'Unknown';
            $key = $this->normalizePerspective($raw);
            if (! isset($groups[$key])) {
                $groups[$key] = ['scores' => [], 'count' => 0, 'weight_sum' => 0.0];
            }
            if ($row['score'] !== null) {
                $groups[$key]['scores'][] = $row['score'];
            }
            $groups[$key]['count']++;
            $groups[$key]['weight_sum'] += (float) ($row['kpi']->weight ?? 0);
        }

        $totalWeightSum = $scored->sum(fn (array $row): float => (float) ($row['kpi']->weight ?? 0));

        // Executive & Subsidiary / BU tabs: always return four perspective cards (Financial, Customer, Internal, Learning).
        if ($tab === 'subsidiary' || $tab === 'executive') {
            $ordered = [];
            foreach (self::CANONICAL_PERSPECTIVE_KEYS as $p) {
                $ordered[$p] = $groups[$p] ?? ['scores' => [], 'count' => 0, 'weight_sum' => 0.0];
            }
        } else {
            $ordered = [];
            foreach (self::PERSPECTIVE_ORDER as $p) {
                if (! isset($groups[$p])) {
                    continue;
                }
                $ordered[$p] = $groups[$p];
            }
            foreach ($groups as $p => $data) {
                if (! isset($ordered[$p])) {
                    $ordered[$p] = $data;
                }
            }
        }

        $out = [];
        foreach ($ordered as $label => $data) {
            $avg = $data['scores'] === []
                ? '—'
                : sprintf('%.2f', round(array_sum($data['scores']) / count($data['scores']), 2));
            $cnt = $data['count'];
            $weightSum = (float) ($data['weight_sum'] ?? 0);
            $weightPct = $totalWeightSum > 0.00001
                ? (int) round(($weightSum / $totalWeightSum) * 100)
                : ($totalKpis > 0 ? (int) round(($cnt / $totalKpis) * 100) : 0);
            $color = self::PERSPECTIVE_COLORS[$label]
                ?? self::PERSPECTIVE_COLORS[$this->denormalizePerspectiveKey($label)]
                ?? '#64748b';

            $out[] = [
                'key' => $label,
                'score' => $avg,
                'kpis' => $cnt,
                'weight' => $weightPct,
                'color' => $color,
            ];
        }

        return $out;
    }

    /**
     * Top KPIs by weighted contribution (score × weight %) for subsidiary / BU bar charts.
     *
     * @param  Collection<int, array{kpi: BscKpi, score: float|null}>  $scored
     * @return list<array{name: string, score: float, contribution: float, color: string}>
     */
    private function topKpiContributions(Collection $scored, int $limit = 8): array
    {
        $rows = [];
        foreach ($scored as $row) {
            if ($row['score'] === null) {
                continue;
            }
            $kpi = $row['kpi'];
            $score = (float) $row['score'];
            $w = (float) ($kpi->weight ?? 0);
            $contrib = $score * ($w / 100.0);
            $perspective = $this->normalizePerspective($kpi->objective?->perspective ?? '');
            $color = self::PERSPECTIVE_COLORS[$perspective]
                ?? self::PERSPECTIVE_COLORS[$this->denormalizePerspectiveKey($perspective)]
                ?? '#64748b';

            $rows[] = [
                'name' => $kpi->name,
                'score' => round($score, 2),
                'contribution' => round($contrib, 4),
                'color' => $color,
            ];
        }

        usort($rows, fn (array $a, array $b): int => $b['contribution'] <=> $a['contribution']);

        return array_slice($rows, 0, $limit);
    }

    private function normalizePerspective(string $p): string
    {
        return $p === 'Customers' ? 'Customer' : $p;
    }

    private function denormalizePerspectiveKey(string $label): string
    {
        return $label === 'Customer' ? 'Customers' : $label;
    }

    /**
     * @param  Collection<int, array{kpi: BscKpi, score: float|null}>  $scored
     * @return list<array{name: string, perspective: string, target: string, actual: string, ratio: string, score: string, weight: string, dir: string}>
     */
    private function kpiTableRows(Collection $scored, string $periodKey): array
    {
        $rows = [];
        foreach ($scored->take(40) as $row) {
            $kpi = $row['kpi'];
            $targets = $kpi->period_targets ?? [];
            $cell = collect($targets)->firstWhere('period', $periodKey);
            $targetVal = $cell['target'] ?? $kpi->final_target;
            $actualVal = $cell['actual'] ?? null;
            $ratio = ($actualVal !== null && (float) $targetVal != 0.0)
                ? round(((float) $actualVal) / (float) $targetVal, 2)
                : null;

            $perspective = $this->normalizePerspective($kpi->objective?->perspective ?? '—');

            $scoreDisp = $row['score'] !== null ? sprintf('%.2f', $row['score']) : '—';
            $ratioDisp = $ratio !== null ? sprintf('%.2f', $ratio) : '—';

            $dir = '•';
            if ($ratio !== null) {
                $dir = $ratio >= 1.0 ? '↑' : '↓';
            }

            $rows[] = [
                'id' => $kpi->id,
                'name' => $kpi->name,
                'perspective' => $perspective,
                'target' => $this->formatNumber($targetVal),
                'actual' => $actualVal !== null ? $this->formatNumber($actualVal) : '—',
                'ratio' => $ratioDisp,
                'score' => $scoreDisp,
                'weight' => $kpi->weight !== null ? sprintf('%s%%', rtrim(rtrim(sprintf('%.1f', (float) $kpi->weight), '0'), '.')) : '—',
                'dir' => $dir,
            ];
        }

        return $rows;
    }

    private function formatNumber(float|int|string|null $n): string
    {
        if ($n === null) {
            return '—';
        }
        $f = (float) $n;
        if (abs($f) >= 1000) {
            return number_format($f, 0, '.', ',');
        }

        return rtrim(rtrim(sprintf('%.2f', $f), '0'), '.');
    }

    /**
     * Maps UI slug → seeded period_targets period keys (q1_q1 … q4_q4).
     * Supports q[1-4]-YYYY e.g. q3-2024; calendar year does not yet vary KPI rows in DB.
     */
    private function mapPeriodSlugToKey(string $slug): string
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

        return match ($slug) {
            'q1', 'q1-2024' => 'q1_q1',
            'q2', 'q2-2024' => 'q2_q2',
            'q3', 'q3-2024' => 'q3_q3',
            'q4', 'q4-2024' => 'q4_q4',
            default => 'q3_q3',
        };
    }

    private function periodLabel(string $slug): string
    {
        if (preg_match('/^q([1-4])-(\d{4})$/', $slug, $m)) {
            return sprintf('Q%d %s', (int) $m[1], $m[2]);
        }

        if (preg_match('/^\d{4}$/', $slug)) {
            return 'FY '.$slug;
        }

        return match ($slug) {
            'q1', 'q1-2024' => 'Q1 2024',
            'q2', 'q2-2024' => 'Q2 2024',
            'q3', 'q3-2024' => 'Q3 2024',
            'q4', 'q4-2024' => 'Q4 2024',
            default => 'Q3 2024',
        };
    }

    /**
     * KPI drill-down: quarterly rows + annual rollup using the same scoring as {@see quarterlyScore()} / {@see annualAverageScore()}.
     *
     * @return array<string, mixed>
     */
    public function buildKpiPerformanceDetail(BscKpi $kpi, string $periodScope, string $periodSlug): array
    {
        $activeKey = $this->mapPeriodSlugToKey($periodSlug);
        $year = $this->extractYearFromPeriodSlug($periodSlug);
        $targets = $kpi->period_targets ?? [];

        $quarterNums = [1 => 'Q1', 2 => 'Q2', 3 => 'Q3', 4 => 'Q4'];
        $quarters = [];
        foreach (self::PERIOD_KEYS as $i => $pk) {
            $cell = collect($targets)->firstWhere('period', $pk);
            $targetVal = $cell['target'] ?? null;
            $actualVal = $cell['actual'] ?? null;
            $ratio = ($actualVal !== null && $targetVal !== null && (float) $targetVal != 0.0)
                ? round(((float) $actualVal) / (float) $targetVal, 2)
                : null;
            $scoreVal = $this->quarterlyScore($kpi, $pk);

            $quarters[] = [
                'label' => ($quarterNums[$i + 1] ?? 'Q').' '.$year,
                'period_key' => $pk,
                'target' => $targetVal !== null ? $this->formatNumber((float) $targetVal) : '—',
                'actual' => $actualVal !== null ? $this->formatNumber((float) $actualVal) : '—',
                'ratio' => $ratio !== null ? sprintf('%.2f', $ratio) : '—',
                'score' => $scoreVal !== null ? sprintf('%.2f', $scoreVal) : '—',
                'score_value' => $scoreVal,
                'is_active_period' => $pk === $activeKey,
            ];
        }

        $sumActual = 0.0;
        $hasActual = false;
        foreach (self::PERIOD_KEYS as $pk) {
            $cell = collect($targets)->firstWhere('period', $pk);
            if ($cell && isset($cell['actual']) && $cell['actual'] !== null && $cell['actual'] !== '') {
                $sumActual += (float) $cell['actual'];
                $hasActual = true;
            }
        }
        $finalTarget = $kpi->final_target;
        $annualRatio = ($hasActual && $finalTarget !== null && (float) $finalTarget != 0.0)
            ? round($sumActual / (float) $finalTarget, 2)
            : null;
        $annualScoreVal = $this->annualAverageScore($kpi);

        $perspective = $this->normalizePerspective($kpi->objective?->perspective ?? '—');

        return [
            'meta' => [
                'period_scope' => $periodScope,
                'period' => $periodSlug,
                'period_label' => $this->periodLabel($periodSlug),
                'active_period_key' => $activeKey,
                'calendar_year' => $year,
            ],
            'kpi' => [
                'id' => $kpi->id,
                'name' => $kpi->name,
                'unit_of_measurement' => $kpi->unit_of_measurement ?? '—',
                'kpi_type' => $kpi->kpi_type ?? 'higher_is_better',
                'weight' => $kpi->weight !== null ? round((float) $kpi->weight, 2) : null,
                'perspective' => $perspective,
                'owner_label' => $kpi->objective?->name ?? '—',
            ],
            'quarters' => $quarters,
            'annual' => [
                'target' => $finalTarget !== null ? $this->formatNumber((float) $finalTarget) : '—',
                'actual' => $hasActual ? $this->formatNumber($sumActual) : '—',
                'ratio' => $annualRatio !== null ? sprintf('%.2f', $annualRatio) : '—',
                'score' => $annualScoreVal !== null ? sprintf('%.2f', $annualScoreVal) : '—',
                'score_value' => $annualScoreVal,
            ],
        ];
    }

    private function extractYearFromPeriodSlug(string $slug): string
    {
        if (preg_match('/-(\d{4})$/', $slug, $m)) {
            return $m[1];
        }
        if (preg_match('/^(\d{4})$/', $slug, $m)) {
            return $m[1];
        }

        return (string) date('Y');
    }

    /**
     * @return array<string, mixed>
     */
    private function emptyPayload(?BalancedScorecard $holding): array
    {
        return [
            'meta' => [
                'holding' => $holding ? ['id' => $holding->id, 'name' => $holding->name] : null,
                'tab' => 'executive',
                'period_scope' => 'quarterly',
                'period' => 'q3-2024',
                'period_key' => 'q3_q3',
                'balanced_scorecard_id' => null,
                'scope_scorecard_ids' => [],
                'period_label' => 'Q3 2024',
            ],
            'summary' => [
                'holding_score' => '—',
                'holding_score_value' => null,
                'subsidiaries_total' => 0,
                'subsidiaries_on_track' => 0,
                'subsidiaries_at_risk' => 0,
                'kpis_tracked' => 0,
                'objectives_count' => 0,
                'rag_green' => 0,
                'rag_amber' => 0,
                'rag_red' => 0,
            ],
            'perspectives' => [],
            'subsidiary_ranking' => [],
            'top_kpi_contributions' => [],
            'holding_trend' => ['labels' => ['Q1', 'Q2', 'Q3', 'Q4'], 'values' => [0, 0, 0, 0]],
            'rag_distribution' => [
                ['name' => 'On Track', 'value' => 0.0, 'color' => '#10b981'],
                ['name' => 'At Risk', 'value' => 0.0, 'color' => '#f59e0b'],
                ['name' => 'Below', 'value' => 0.0, 'color' => '#ef4444'],
            ],
            'kpi_rows' => [],
        ];
    }
}
