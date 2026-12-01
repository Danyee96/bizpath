<template>
  <div
    v-if="rows.length"
    class="rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50/90 dark:bg-surface-900/55 overflow-hidden"
  >
    <dl class="divide-y divide-surface-200 dark:divide-surface-700">
      <div
        v-for="(row, i) in rows"
        :key="i"
        class="grid grid-cols-1 sm:grid-cols-[minmax(0,38%)_minmax(0,62%)] gap-x-4 gap-y-1 px-4 py-2.5 text-sm items-baseline"
      >
        <dt class="text-surface-500 dark:text-surface-400 font-medium">{{ row.label }}</dt>
        <dd class="text-surface-900 dark:text-surface-0 break-words">{{ row.value }}</dd>
      </div>
    </dl>
  </div>
</template>

<script setup>
defineProps({
  /** `{ label, value }[]` built by `balancedScorecardWorkflowSummaryRows` or callers */
  rows: {
    type: Array,
    default: () => [],
  },
})
</script>
