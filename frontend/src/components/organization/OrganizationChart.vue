<template>
  <div class="rounded-2xl overflow-hidden bg-surface-0 dark:bg-surface-800 shadow-sm border border-surface-200 dark:border-surface-700">
    <!-- Card Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 p-4 sm:p-5 md:p-6 border-b border-surface-100 dark:border-surface-700">
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style="background: linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%);">
          <i class="pi pi-share-alt text-white"></i>
        </div>
        <div class="min-w-0">
          <h2 class="text-lg sm:text-xl font-bold text-surface-900 dark:text-surface-0 truncate">{{ t('org_chart_heading') }}</h2>
          <p class="text-surface-500 dark:text-surface-400 text-xs sm:text-sm truncate">{{ t('org_chart_subheading') }}</p>
        </div>
      </div>
      <div class="flex gap-1 sm:gap-2 self-end sm:self-auto">
        <Button icon="pi pi-search-plus" severity="secondary" text rounded v-tooltip.top="t('org_zoom_in')" @click="zoomIn" />
        <Button icon="pi pi-search-minus" severity="secondary" text rounded v-tooltip.top="t('org_zoom_out')" @click="zoomOut" />
        <Button icon="pi pi-refresh" severity="secondary" text rounded v-tooltip.top="t('org_chart_reset_view')" @click="resetZoom" />
      </div>
    </div>

    <!-- Chart Content -->
    <div class="p-3 sm:p-4 md:p-6 relative min-h-[400px]">

      <!-- Loading Skeleton -->
      <div v-if="loading" class="space-y-8">
        <div class="flex justify-center">
          <div class="max-w-xs w-full p-6 rounded-2xl" style="background: linear-gradient(135deg, #123C3F 0%, #1a4f4f 100%);">
            <Skeleton height="1.5rem" class="mb-3" />
            <Skeleton height="1rem" class="w-1/2 mx-auto" />
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div v-for="n in 4" :key="n" class="bg-surface-50 dark:bg-surface-900 rounded-xl p-4">
            <Skeleton height="1rem" class="mb-2" />
            <Skeleton height="0.75rem" class="mb-3 w-2/3" />
            <Skeleton height="1.5rem" borderRadius="8px" />
          </div>
        </div>
      </div>

      <!-- Chart (horizontal scroll wrapper for very wide hierarchies) -->
      <div v-else class="overflow-x-auto -mx-3 sm:-mx-4 md:-mx-6 px-3 sm:px-4 md:px-6">
        <div class="chart-container mx-auto" :style="`transform: scale(${zoomLevel}); transform-origin: center top;`">

          <!-- Pending / workflow reminder -->
          <!-- <Message v-if="hasWorkflowAttention" severity="warn" :closable="false" class="mb-6">
            {{ workflowBannerText }}
          </Message> -->

          <!-- Level 1: Holding -->
          <div v-if="rootUnit" class="flex justify-center mb-8 sm:mb-10 md:mb-12">
            <div
              class="root-node cursor-pointer w-full max-w-xs sm:max-w-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-center"
              @click="$emit('view-bsc', rootUnit)"
            >
              <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 bg-white/20">
                <i class="pi pi-building text-white text-xl sm:text-2xl"></i>
              </div>
              <h3 class="font-bold text-white text-base sm:text-lg md:text-xl mb-2 break-words">{{ rootUnit.name }}</h3>
              <span class="inline-block px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-white/20 text-white mb-2">
                {{ t('org_chart_level_holding') }}
              </span>
              <div v-if="rootUnit.status && rootUnit.status !== 'approved'" class="mt-2 flex justify-center">
                <span
                  class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wide"
                  :class="bscWorkflowStatusBadgeClass(rootUnit.status)"
                >
                  {{ workflowLabel(rootUnit.status) }}
                </span>
              </div>
            </div>
          </div>

          <!-- Connector root → sectors (single vertical drop only) -->
          <div v-if="filteredSectors.length" class="flex justify-center">
            <div class="w-0.5 h-10 sm:h-12" style="background: linear-gradient(180deg, #6FCE74 0%, #2c8f6a 100%);"></div>
          </div>

          <!-- Level 2: Sectors — single horizontal row, scrolls horizontally if too wide -->
          <!-- Wrapper must shrink-wrap columns (inline-flex + center) so the absolute
               .connector-hbar’s left/right are relative to actual row width, not full viewport. -->
          <div v-if="filteredSectors.length" class="mb-12 flex justify-center">
            <div
              class="relative inline-flex items-start"
              :style="`gap: ${gapPx}px; --cols: ${filteredSectors.length};`"
            >
              <!-- Horizontal connector bar across all sectors (only if >1) -->
              <div v-if="filteredSectors.length > 1" class="connector-hbar"></div>

              <div
                v-for="sector in filteredSectors"
                :key="sector.id"
                class="flex flex-col items-center flex-shrink-0"
                style="width: 220px;"
              >
                <!-- Vertical drop from horizontal bar to card -->
                <div class="w-0.5 h-8" style="background: linear-gradient(180deg, #6FCE74 0%, #2c8f6a 100%); flex-shrink: 0;"></div>

                <!-- Sector Card -->
                <div
                  class="sector-node w-full cursor-pointer rounded-2xl bg-surface-0 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 shadow-sm hover:shadow-lg transition-all duration-300 p-4 flex flex-col"
                  @click="$emit('view-bsc', sector)"
                >
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center mb-3 flex-shrink-0" style="background: linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%);">
                    <i class="pi pi-th-large text-white"></i>
                  </div>
                  <h4 class="font-bold text-surface-900 dark:text-surface-0 text-sm sm:text-base mb-2 leading-snug break-words">{{ sector.name }}</h4>
                  <div class="mb-3 flex flex-col gap-1.5">
                    <span class="inline-block self-start px-2 py-0.5 rounded-full text-[11px] font-medium bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                      {{ t('org_chart_level_sector') }}
                    </span>
                    <span
                      v-if="sector.status && sector.status !== 'approved'"
                      class="inline-flex self-start items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide"
                      :class="bscWorkflowStatusBadgeClass(sector.status)"
                    >
                      {{ workflowLabel(sector.status) }}
                    </span>
                  </div>
                  <div class="mt-auto">
                    <Button
                      v-if="sector.children.length"
                      :icon="expandedUnits.has(sector.id) ? 'pi pi-chevron-up' : 'pi pi-chevron-down'"
                      :label="sectorExpandLabel(sector)"
                      size="small"
                      class="w-full !text-white"
                      style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none;"
                      @click.stop="toggleExpand(sector.id)"
                    />
                    <p v-else class="text-xs text-surface-400 text-center py-1.5">{{ t('org_chart_no_sub_units') }}</p>
                  </div>
                </div>

                <!-- Level 3: Sub-units -->
                <Transition name="slide-down">
                  <div v-if="sector.children.length && expandedUnits.has(sector.id)" class="w-full mt-4">
                    <div class="flex justify-center mb-3">
                      <div class="h-5 w-0.5" style="background: linear-gradient(180deg, #6FCE74 0%, #2c8f6a 100%);"></div>
                    </div>
                    <div class="space-y-2">
                      <div
                        v-for="sub in sector.children"
                        :key="sub.id"
                        class="sub-node cursor-pointer rounded-xl bg-surface-50 dark:bg-surface-900 border border-surface-100 dark:border-surface-700 p-3 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200"
                        @click="$emit('view-bsc', sub)"
                      >
                        <div class="flex items-start gap-2.5">
                          <div class="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
                            <i class="pi pi-sitemap text-white text-xs"></i>
                          </div>
                          <div class="min-w-0 flex-1">
                            <p class="font-semibold text-surface-900 dark:text-surface-0 text-xs sm:text-sm leading-tight break-words">{{ sub.name }}</p>
                            <span class="text-[10px] text-surface-400 dark:text-surface-500">{{ t('org_chart_level_sub_unit') }}</span>
                            <div v-if="sub.status && sub.status !== 'approved'" class="mt-1.5">
                              <span
                                class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide"
                                :class="bscWorkflowStatusBadgeClass(sub.status)"
                              >
                                {{ workflowLabel(sub.status) }}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Transition>
              </div>
            </div>
          </div>

          <!-- Empty: no data at all -->
          <div v-else-if="!rootUnit" class="text-center py-20 px-4">
            <i class="pi pi-sitemap text-6xl text-surface-300 dark:text-surface-600 mb-4 block"></i>
            <h3 class="text-xl font-semibold text-surface-600 dark:text-surface-400">{{ t('org_chart_empty_title') }}</h3>
            <p class="text-surface-400 mt-2 max-w-md mx-auto">
              {{ t('org_chart_empty_body') }}
            </p>
          </div>

          <!-- Empty: filtered search — holding exists but query hides all sectors -->
          <div v-else-if="rootUnit && searchQuery.trim() && !filteredSectors.length" class="text-center py-12">
            <i class="pi pi-filter-slash text-4xl text-surface-300 dark:text-surface-600 mb-3 block"></i>
            <p class="text-surface-400">{{ t('org_chart_no_sectors_search') }}</p>
          </div>

          <!-- Holding approved; no subsidiaries at this level yet (or still pending approval) -->
          <div v-else-if="rootUnit && !filteredSectors.length" class="text-center py-10 px-4">
            <p class="text-sm text-surface-400 max-w-md mx-auto">
              {{ t('org_chart_filter_hint') }}
            </p>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { bscUnits, unitsVisibleOnOrganizationStructure, bscWorkflowStatusBadgeClass } from '@/service/bscStore'

const { t } = useI18n()

const props = defineProps({
  searchQuery:         { type: String,  default: '' },
  selectedDepartments: { type: Array,   default: () => [] },
  statusFilter:        { type: String,  default: 'all' },
  loading:             { type: Boolean, default: false }
})

defineEmits(['view-unit-details', 'edit-unit', 'add-sub-unit', 'view-bsc'])

const expandedUnits = ref(new Set())
const zoomLevel     = ref(1)

const zoomIn    = () => { if (zoomLevel.value < 1.5) zoomLevel.value = +(zoomLevel.value + 0.1).toFixed(1) }
const zoomOut   = () => { if (zoomLevel.value > 0.5) zoomLevel.value = +(zoomLevel.value - 0.1).toFixed(1) }
const resetZoom = () => { zoomLevel.value = 1 }

const toggleExpand = (id) => {
  const s = new Set(expandedUnits.value)
  s.has(id) ? s.delete(id) : s.add(id)
  expandedUnits.value = s
}

function sectorExpandLabel(sector) {
  if (expandedUnits.value.has(sector.id)) return t('Hide')
  const n = sector.children.length
  return n === 1 ? t('org_chart_one_subunit') : t('org_chart_n_subunits', { n })
}

function workflowLabel(status) {
  const s = status ?? 'approved'
  const map = {
    approved: 'Approved',
    pending: 'Pending approval',
    draft: 'Draft',
    rejected: 'Rejected',
  }
  const key = map[s]
  return key ? t(key) : String(s)
}

const visibleUnits = computed(() => unitsVisibleOnOrganizationStructure(bscUnits))

const hasWorkflowAttention = computed(() =>
  visibleUnits.value.some(u =>
    u.level > 1 && ['pending', 'draft', 'rejected'].includes(u.status ?? ''),
  ),
)

const workflowBannerText =
  'Subsidiaries submitted for approval (or rejected drafts) appear below with their status. Approved units stay visible without a badge.'

// Level 1 root — holding (typically approved)
const rootUnit = computed(() => visibleUnits.value.find(u => u.level === 1) || null)

// Level 2 sectors with Level 3 children
const sectorData = computed(() =>
  visibleUnits.value
    .filter(u => u.level === 2)
    .map(sector => ({
      ...sector,
      children: visibleUnits.value.filter(c => c.parentId === sector.id && c.level === 3),
    })),
)

function matchesStatus(u, filter) {
  if (!filter || filter === 'all') return true
  return (u.status ?? 'approved') === filter
}

// Status filter + search on sector names / sub-unit names
const filteredSectors = computed(() => {
  const sf = props.statusFilter
  let rows = sectorData.value.map((sector) => ({
    ...sector,
    children: sector.children.filter((c) => matchesStatus(c, sf)),
  }))
  rows = rows.filter((sector) => matchesStatus(sector, sf) || sector.children.length > 0)

  const q = props.searchQuery?.trim().toLowerCase()
  if (!q) return rows
  return rows
    .map((s) => ({
      ...s,
      children: s.children.filter((c) => c.name.toLowerCase().includes(q)),
    }))
    .filter((s) => s.name.toLowerCase().includes(q) || s.children.length)
})

// Expand sectors that contain pending sub-units so “submit for approval” is visible without an extra click
watch(
  filteredSectors,
  (sectors) => {
    const next = new Set(expandedUnits.value)
    sectors.forEach((sec) => {
      const sectorPending = (sec.status ?? '') === 'pending'
      const childPending = sec.children.some((c) => (c.status ?? '') === 'pending')
      if (sectorPending || childPending) {
        next.add(sec.id)
      }
    })
    expandedUnits.value = next
  },
  { deep: true },
)

// Gap in px — used for spacing between sector cards in the horizontal row
const gapPx = computed(() => {
  if (typeof window === 'undefined') return 24
  const w = window.innerWidth
  if (w >= 768) return 24
  if (w >= 640) return 20
  return 16
})
</script>

<style scoped>
.root-node {
  background: linear-gradient(135deg, #123C3F 0%, #1a4f4f 60%, #6FCE74 100%);
  box-shadow: 0 8px 32px rgba(13, 14, 46, 0.35);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.root-node:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(13, 14, 46, 0.45); }

.sector-node:hover { transform: translateY(-2px); }
.sector-node { min-height: 180px; }

.chart-container { transition: transform 0.3s ease; display: inline-block; min-width: 100%; }

/* Horizontal connector bar across the single sector row.
   Each sector column is a fixed 220px wide. The bar spans from the center
   of the first column (110px in) to the center of the last column (110px from end). */
.connector-hbar {
  position: absolute;
  top: 0;
  left: 110px;
  right: 110px;
  height: 2px;
  background: linear-gradient(90deg, #6FCE74 0%, #2c8f6a 100%);
  border-radius: 2px;
  pointer-events: none;
  z-index: 0;
}

.slide-down-enter-active, .slide-down-leave-active { transition: all 0.35s ease; }
.slide-down-enter-from, .slide-down-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
