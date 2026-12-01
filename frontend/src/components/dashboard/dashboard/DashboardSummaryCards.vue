<template>
  <div class="bsc-summary-grid">
    <div
      v-for="(item, index) in summaryData"
      :key="index"
      class="bsc-summary-card animate-fade-in"
      :class="accentClass(item, index)"
      :style="{ animationDelay: `${index * 0.06}s` }"
      role="button"
      tabindex="0"
      @click="$emit('view-stat-details', item)"
      @keydown.enter="$emit('view-stat-details', item)"
    >
      <div class="bsc-summary-card-inner">
        <div class="p-5 flex flex-col gap-3 h-full">
          <div class="flex items-start justify-between gap-2">
            <span
              class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-[1.05rem]"
              :class="iconChipClass(item, index)"
            >
              <i :class="item.icon || 'pi pi-chart-bar'" />
            </span>
            <span class="summary-card__trend-mark" aria-hidden="true">
              <i class="pi pi-arrow-up-right" />
            </span>
          </div>
          <div>
            <div
              class="text-2xl sm:text-[1.65rem] font-bold tracking-tight tabular-nums leading-tight"
              :class="valueClass(item)"
            >
              {{ item.value }}
            </div>
            <span class="text-[13px] font-medium text-surface-500 dark:text-surface-400">
              {{ item.title }}
            </span>
          </div>
          <p class="text-xs leading-snug text-surface-500 dark:text-surface-400 mt-auto">
            <span v-if="item.hint" :class="hintClass(item)">{{ item.hint }}</span>
            <span v-else>{{ item.change }} vs last period</span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'

const subsidiaryThemeActive = inject('subsidiaryThemeActive', computed(() => false))

defineProps({
  summaryData: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['view-stat-details'])

// Neutral fallback rotation for cards without an explicit tone (mirrors the Home page's stat chips).
const NEUTRAL_ACCENTS = ['chip-green', 'chip-blue', 'chip-indigo', 'chip-amber']
const CARD_ACCENTS = ['accent-green', 'accent-teal', 'accent-blue', 'accent-amber']

function accentClass(item, index) {
  if (subsidiaryThemeActive.value) return 'accent-slate'
  if (item.valueTone === 'danger') return 'accent-red'
  if (item.valueTone === 'emerald' || item.valueTone === 'primary') return 'accent-green'
  return CARD_ACCENTS[index % CARD_ACCENTS.length]
}

function iconChipClass(item, index) {
  const sub = subsidiaryThemeActive.value
  if (sub) return 'chip-slate'
  if (item.valueTone === 'primary') return 'chip-green'
  if (item.valueTone === 'emerald') return 'chip-green'
  if (item.valueTone === 'danger') return 'chip-red'
  return NEUTRAL_ACCENTS[index % NEUTRAL_ACCENTS.length]
}

function valueClass(item) {
  const sub = subsidiaryThemeActive.value
  if (item.valueTone === 'primary') {
    return sub ? 'text-slate-700 dark:text-slate-300' : 'text-[#2c8f6a] dark:text-[#8fdb8f]'
  }
  if (item.valueTone === 'emerald') return 'text-emerald-600 dark:text-emerald-400'
  if (item.valueTone === 'danger') return 'text-red-600 dark:text-red-400'
  return 'text-surface-900 dark:text-surface-0'
}

function hintClass(item) {
  const sub = subsidiaryThemeActive.value
  if (item.hintTone === 'primary') {
    return sub
      ? 'text-slate-600 dark:text-slate-400 font-medium'
      : 'text-[#2c8f6a]/90 dark:text-[#b8bbf0] font-medium'
  }
  if (item.hintTone === 'emerald') return 'text-emerald-600 dark:text-emerald-400 font-medium'
  if (item.hintTone === 'danger') return 'text-red-600 dark:text-red-400 font-medium'
  return ''
}
</script>

<style scoped>
.bsc-summary-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.bsc-summary-card {
  position: relative;
  min-width: 0;
  border-radius: 1rem;
  outline: none;
}

.bsc-summary-card::before {
  position: absolute;
  z-index: 2;
  width: 3px;
  inset-block: 1rem;
  inset-inline-start: 0;
  border-radius: 999px;
  background: var(--card-accent, #6fce74);
  content: '';
}

.bsc-summary-card:focus-visible { box-shadow: 0 0 0 3px rgba(111, 206, 116, 0.28); }

.bsc-summary-card-inner {
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--p-surface-200);
  border-radius: 1rem;
  background: color-mix(in srgb, white 97%, var(--card-accent));
  box-shadow: var(--shadow-sm);
  transition: transform var(--duration-base) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard);
}

.bsc-summary-card:hover .bsc-summary-card-inner {
  border-color: color-mix(in srgb, var(--card-accent) 28%, var(--p-surface-200));
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.summary-card__trend-mark {
  display: flex;
  width: 1.75rem;
  height: 1.75rem;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: color-mix(in srgb, var(--card-accent) 10%, transparent);
  color: var(--card-accent);
  font-size: 0.68rem;
  opacity: 0;
  transform: translate(-4px, 4px);
  transition: opacity var(--duration-fast), transform var(--duration-fast);
}

.bsc-summary-card:hover .summary-card__trend-mark,
.bsc-summary-card:focus-visible .summary-card__trend-mark { opacity: 1; transform: translate(0, 0); }

.accent-green { --card-accent: #2c8f6a; }
.accent-teal { --card-accent: #1a4f4f; }
.accent-blue { --card-accent: #3b82f6; }
.accent-amber { --card-accent: #d99518; }
.accent-red { --card-accent: #dc524c; }
.accent-slate { --card-accent: #64748b; }

@media (max-width: 1024px) {
  .bsc-summary-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .bsc-summary-grid {
    grid-template-columns: 1fr;
  }
}

.animate-fade-in {
  animation: fadeInUp 0.45s ease-out both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Muted icon chips — light mode */
.chip-green  { background: rgba(111, 206, 116, 0.14); color: #2c8f6a; }
.chip-blue   { background: rgba(59, 130, 246, 0.12); color: #2563eb; }
.chip-indigo { background: rgba(99, 102, 241, 0.12); color: #4f46e5; }
.chip-amber  { background: rgba(245, 158, 11, 0.14); color: #b45309; }
.chip-red    { background: rgba(239, 68, 68, 0.12); color: #b91c1c; }
.chip-slate  { background: rgba(100, 116, 139, 0.14); color: #475569; }

@media (prefers-reduced-motion: reduce) {
  .animate-fade-in {
    animation: none;
  }

  .bsc-summary-card-inner,
  .summary-card__trend-mark { transition: none; }
}
</style>

<!--
  Unscoped on purpose: Vue's scoped-CSS compiler mis-parses ":global(.app-dark) .foo { }" (and a bare
  ".app-dark .foo" inside a scoped block, since .app-dark lives on <html>, outside this component's
  scope) — dark-mode overrides have to live in a plain, non-scoped <style> block instead.
-->
<style>
.app-dark .chip-green  { background: rgba(111, 206, 116, 0.16); color: #8fdb8f; }
.app-dark .chip-blue   { background: rgba(59, 130, 246, 0.18); color: #93c5fd; }
.app-dark .chip-indigo { background: rgba(99, 102, 241, 0.18); color: #a5b4fc; }
.app-dark .chip-amber  { background: rgba(245, 158, 11, 0.18); color: #fcd34d; }
.app-dark .chip-red    { background: rgba(239, 68, 68, 0.16); color: #fca5a5; }
.app-dark .chip-slate  { background: rgba(148, 163, 184, 0.18); color: #cbd5e1; }
.app-dark .bsc-summary-card-inner {
  border-color: rgba(111, 206, 116, 0.1);
  background: color-mix(in srgb, #102a2a 94%, var(--card-accent));
}
</style>
