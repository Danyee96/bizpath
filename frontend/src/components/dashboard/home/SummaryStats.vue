<template>
  <!-- Match WelcomeCard content inset: rail (sm+) + lg:px-6 inner; mobile px-4 only -->
  <div class="lg:col-span-8 dashboard-summary-grid px-4 lg:px-0 lg:ps-9 lg:pe-6">
    <button
      v-for="(stat, index) in summaryStats"
      :key="index"
      type="button"
      class="asc-card animate-fade-in"
      :style="{ animationDelay: `${index * 0.06}s` }"
      @click="$emit('view-stat-details', stat)"
    >
      <div class="asc-row">
        <span class="asc-icon" :class="`asc-icon--${accentFor(stat)}`">
          <i :class="iconFor(stat)" />
        </span>
        <span
          v-if="stat.change && stat.change !== '—'"
          class="asc-delta"
          :class="stat.positive ? 'asc-delta--up' : 'asc-delta--down'"
        >
          <i :class="stat.positive ? 'pi pi-arrow-up-right' : 'pi pi-arrow-down-right'" />
          {{ stat.change }}
        </span>
      </div>

      <div class="asc-value">{{ stat.value }}</div>
      <div class="asc-label">{{ summaryTitle(stat) }}</div>
    </button>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  summaryStats: {
    type: Array,
    default: () => [
      { title_key: 'home_summary_holding_score', title: 'Holding score', value: '24', change: '+12%', positive: true },
      { title_key: 'home_summary_subsidiaries_on_track', title: 'Subsidiaries on track', value: '18', change: '+5%', positive: true },
      { title_key: 'home_summary_kpis_tracked', title: 'KPIs tracked', value: '4', change: '-2', positive: false },
      { title_key: 'home_summary_objectives', title: 'Objectives', value: '2', change: '0', positive: false }
    ]
  }
})

defineEmits(['view-stat-details'])

function summaryTitle (stat) {
  if (stat.title_key) {
    return t(stat.title_key)
  }
  return stat.title ?? ''
}

// Backend sends value/change only — icon + accent are a presentational mapping by stat key.
const STAT_STYLE = {
  home_summary_holding_score: { icon: 'pi pi-gauge', accent: 'green' },
  home_summary_subsidiaries_on_track: { icon: 'pi pi-building', accent: 'blue' },
  home_summary_kpis_tracked: { icon: 'pi pi-chart-line', accent: 'indigo' },
  home_summary_objectives: { icon: 'pi pi-flag', accent: 'amber' },
}

function iconFor (stat) {
  return STAT_STYLE[stat.title_key]?.icon ?? 'pi pi-chart-bar'
}

function accentFor (stat) {
  return STAT_STYLE[stat.title_key]?.accent ?? 'green'
}
</script>

<style scoped>
/* ─── Grid ─────────────────────────────────────────────── */
.dashboard-summary-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}

/* ─── Card base — flat neutral surface, soft shadow, no per-card gradient ── */
.asc-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  text-align: start;
  min-height: 132px;
  padding: 1.125rem 1.25rem;
  border-radius: 1.25rem;
  border: 1px solid var(--surface-200, #e5e7eb);
  background: #ffffff;
  box-shadow:
    0 1px 2px rgba(16, 24, 40, 0.04),
    0 1px 3px rgba(16, 24, 40, 0.05);
  cursor: pointer;
  transition:
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

.asc-card:hover,
.asc-card:focus-visible {
  transform: translateY(-2px);
  border-color: rgba(111, 206, 116, 0.35);
  box-shadow:
    0 8px 20px -6px rgba(16, 24, 40, 0.1),
    0 2px 6px rgba(16, 24, 40, 0.06);
  outline: none;
}

/* ─── Header row: icon chip + delta pill ───────────────────── */
.asc-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
}

.asc-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.85rem;
  font-size: 1.05rem;
  flex-shrink: 0;
}

.asc-icon--green  { background: rgba(111, 206, 116, 0.14); color: #2c8f6a; }
.asc-icon--blue   { background: rgba(59, 130, 246, 0.12); color: #2563eb; }
.asc-icon--indigo { background: rgba(99, 102, 241, 0.12); color: #4f46e5; }
.asc-icon--amber  { background: rgba(245, 158, 11, 0.14); color: #b45309; }

.asc-delta {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  flex-shrink: 0;
  white-space: nowrap;
  padding: 0.25rem 0.55rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 600;
}

.asc-delta i { font-size: 0.6rem; }

.asc-delta--up   { background: rgba(34, 197, 94, 0.12); color: #15803d; }
.asc-delta--down { background: rgba(239, 68, 68, 0.12); color: #b91c1c; }

/* ─── Value + label ─────────────────────────────────────────── */
.asc-value {
  font-size: 1.9rem;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--surface-900, #0f172a);
  margin-top: auto;
}

.asc-label {
  margin-top: 0.3rem;
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--surface-500, #64748b);
}

/* ─── Entrance animation ────────────────────────────────── */
.animate-fade-in {
  animation: fadeInUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ─── Responsive ────────────────────────────────────────── */
@media (max-width: 1024px) {
  .dashboard-summary-grid { grid-template-columns: repeat(2, 1fr); }
  .asc-card { min-height: 118px; padding: 1rem; }
  .asc-value { font-size: 1.6rem; }
}

@media (max-width: 640px) {
  .dashboard-summary-grid { grid-template-columns: 1fr; gap: 0.75rem; }
}

@media (prefers-reduced-motion: reduce) {
  .animate-fade-in { animation: none; }
  .asc-card:hover { transform: none; }
  .asc-card { transition: none; }
}
</style>

<!--
  Unscoped on purpose: Vue's scoped-CSS compiler mis-parses ":global(.app-dark) .foo { }" as
  scoped selectors mixed with :global() and drops the ".foo" part entirely (verified against
  the compiled output), so dark-mode overrides here have to live outside `scoped` instead.
-->
<style>
.app-dark .asc-card {
  background: #15171d;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.03) inset;
}

.app-dark .asc-card:hover,
.app-dark .asc-card:focus-visible {
  border-color: rgba(111, 206, 116, 0.4);
  box-shadow:
    0 10px 26px -8px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(111, 206, 116, 0.14);
}

.app-dark .asc-icon--green  { background: rgba(111, 206, 116, 0.16); color: #8fdb8f; }
.app-dark .asc-icon--blue   { background: rgba(59, 130, 246, 0.18); color: #93c5fd; }
.app-dark .asc-icon--indigo { background: rgba(99, 102, 241, 0.18); color: #a5b4fc; }
.app-dark .asc-icon--amber  { background: rgba(245, 158, 11, 0.18); color: #fcd34d; }

.app-dark .asc-delta--up   { background: rgba(34, 197, 94, 0.16); color: #6ee7b7; }
.app-dark .asc-delta--down { background: rgba(239, 68, 68, 0.16); color: #fca5a5; }

.app-dark .asc-value { color: #f5f5f7; }
.app-dark .asc-label { color: #9ca3af; }
</style>
