<template>
  <div class="strategic-kpis-page flex min-h-screen w-full overflow-x-hidden">

    <!-- ── Left Stats Panel ── -->
    <div class="stats-panel w-72 min-h-screen bg-surface-0 dark:bg-surface-800 border-r border-surface-200 dark:border-surface-700 hidden lg:block">
      <div class="p-6 space-y-5">

        <!-- Classification Donut -->
        <div class="bg-surface-0 dark:bg-surface-800 rounded-xl p-5 border border-surface-100 dark:border-surface-700 shadow-sm">
          <template v-if="loading">
            <Skeleton width="60%" height="1rem" borderRadius="6px" class="mb-4 mx-auto" />
            <div class="flex justify-center mb-4"><Skeleton width="8rem" height="8rem" borderRadius="50%" /></div>
          </template>
          <template v-else>
            <h4 class="font-semibold text-surface-800 dark:text-surface-0 mb-4 text-center text-sm">KPI Classification</h4>
            <div v-if="statistics.total > 0" class="flex justify-center mb-3">
              <Chart type="doughnut" :data="chartData" :options="chartOptions" class="w-32 h-32" />
            </div>
            <div v-else class="flex justify-center mb-3">
              <div class="w-28 h-28 rounded-full bg-surface-100 dark:bg-surface-700 flex items-center justify-center">
                <i class="pi pi-chart-pie text-3xl text-surface-300 dark:text-surface-500"></i>
              </div>
            </div>
            <div class="space-y-2 text-xs">
              <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full" style="background:#6FCE74"></div><span class="text-surface-600 dark:text-surface-300">Strategic: {{ statistics.strategic || 0 }}</span></div>
              <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full" style="background:#2c8f6a"></div><span class="text-surface-600 dark:text-surface-300">Operational: {{ statistics.operational || 0 }}</span></div>
              <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full" style="background:#123C3F"></div><span class="text-surface-600 dark:text-surface-300">General: {{ statistics.general || 0 }}</span></div>
            </div>
            <div class="text-center mt-3 pt-3 border-t border-surface-100 dark:border-surface-700">
              <div class="text-lg font-bold text-surface-800 dark:text-surface-0">{{ statistics.total || 0 }}</div>
              <div class="text-xs text-surface-500 dark:text-surface-400">Total KPIs</div>
            </div>
          </template>
        </div>

        <!-- Type Summary -->
        <div class="bg-surface-0 dark:bg-surface-800 rounded-xl p-4 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="font-semibold text-surface-800 dark:text-surface-0 mb-3 flex items-center gap-2 text-sm">
            <i class="pi pi-sitemap text-indigo-500" style="font-size:16px"></i> Indicator Type
          </h4>
          <div class="grid grid-cols-2 gap-3">
            <div class="text-center">
              <div class="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{{ statistics.composite || 0 }}</div>
              <div class="text-xs text-surface-500 dark:text-surface-400 mt-1">Composite</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-blue-600 dark:text-blue-400">{{ statistics.simple || 0 }}</div>
              <div class="text-xs text-surface-500 dark:text-surface-400 mt-1">Simple</div>
            </div>
          </div>
        </div>

        <!-- Polarity Summary -->
        <div class="bg-surface-0 dark:bg-surface-800 rounded-xl p-4 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="font-semibold text-surface-800 dark:text-surface-0 mb-3 flex items-center gap-2 text-sm">
            <i class="pi pi-arrows-v text-blue-500" style="font-size:16px"></i> Polarity
          </h4>
          <div class="grid grid-cols-2 gap-3">
            <div class="text-center">
              <div class="text-2xl font-bold text-green-600 dark:text-green-400">{{ statistics.positive_polarity || 0 }}</div>
              <div class="text-xs text-surface-500 dark:text-surface-400 mt-1">Positive</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-red-600 dark:text-red-400">{{ statistics.negative_polarity || 0 }}</div>
              <div class="text-xs text-surface-500 dark:text-surface-400 mt-1">Negative</div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- ── Main Content ── -->
    <div class="flex-1 min-h-screen min-w-0">

      <!-- Page Header -->
      <div class="px-6 py-5 border-b border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div class="flex items-center gap-4">
            <div class="flex items-start">
              <div class="w-1 self-stretch rounded-full me-4" style="background: linear-gradient(180deg, #6FCE74 0%, #123C3F 100%);"></div>
              <div>
                <h1 class="text-2xl font-bold text-surface-900 dark:text-surface-0">Strategic KPIs</h1>
                <p class="text-sm text-surface-600 dark:text-surface-300">Manage and track strategic key performance indicators</p>
              </div>
            </div>
          </div>
          <Button
            icon="pi pi-plus"
            label="Create KPI"
            @click="navigateToCreate"
            style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #ffffff;"
          />
        </div>

        <!-- Stat Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
          <div v-for="card in statCards" :key="card.label" class="p-4 rounded-xl text-white" :style="`background: ${card.bg};`">
            <div class="text-2xl font-bold">{{ loading ? '—' : card.value }}</div>
            <div class="text-sm font-medium opacity-90">{{ card.label }}</div>
          </div>
        </div>
      </div>

      <!-- Filters Bar -->
      <div class="px-6 py-3 border-b border-surface-100 dark:border-surface-700 bg-surface-0/95 dark:bg-surface-900/95 backdrop-blur-md">
        <div class="flex flex-col sm:flex-row gap-3">
          <div class="flex-1">
            <IconField>
              <InputIcon class="pi pi-search" />
              <InputText v-model="searchQuery" placeholder="Search KPIs by name..." class="w-full" />
            </IconField>
          </div>
          <Select v-model="filterClassification" :options="classificationOptions" optionLabel="label" optionValue="value" placeholder="All Classifications" class="w-full sm:w-52" />
          <Select v-model="filterType" :options="typeOptions" optionLabel="label" optionValue="value" placeholder="All Types" class="w-full sm:w-40" />
          <div class="flex gap-2">
            <Button icon="pi pi-th-large" :severity="viewMode === 'grid' ? 'primary' : 'secondary'" outlined @click="viewMode = 'grid'" v-tooltip.top="'Grid view'" />
            <Button icon="pi pi-list" :severity="viewMode === 'list' ? 'primary' : 'secondary'" outlined @click="viewMode = 'list'" v-tooltip.top="'List view'" />
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="p-6">

        <!-- Loading -->
        <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="i in 6" :key="i" class="bg-surface-0 dark:bg-surface-800 rounded-xl p-6 shadow-sm border border-surface-100 dark:border-surface-700">
            <Skeleton height="20px" class="mb-4" />
            <Skeleton height="60px" class="mb-4" />
            <Skeleton height="10px" class="mb-2" />
            <Skeleton height="10px" class="mb-4" />
            <div class="flex justify-between"><Skeleton height="28px" width="80px" /><Skeleton height="28px" width="60px" /></div>
          </div>
        </div>

        <!-- Empty -->
        <div v-else-if="filteredKpis.length === 0" class="text-center py-16">
          <div class="w-24 h-24 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center mx-auto mb-4">
            <i class="pi pi-chart-line text-4xl text-indigo-400"></i>
          </div>
          <h3 class="text-lg font-semibold text-surface-600 dark:text-surface-400 mb-2">
            {{ searchQuery || filterClassification || filterType ? 'No KPIs found' : 'No strategic KPIs yet' }}
          </h3>
          <p class="text-surface-500 dark:text-surface-500 mb-6 text-sm">
            {{ searchQuery || filterClassification || filterType ? 'Try adjusting your search or filter criteria' : 'Get started by creating your first strategic KPI' }}
          </p>
          <Button v-if="!searchQuery && !filterClassification && !filterType" icon="pi pi-plus" label="Create Strategic KPI" @click="navigateToCreate" style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #ffffff;" />
        </div>

        <!-- Grid View -->
        <div v-else-if="viewMode === 'grid'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StrategicKpiCard
            v-for="kpi in filteredKpis"
            :key="kpi.id"
            :kpi="kpi"
            @view="navigateToDetail"
            @edit="navigateToEdit"
            @delete="confirmDelete"
            @review="navigateToReview"
            @approve="navigateToReview"
            @reject="navigateToReview"
            @resubmit="handleResubmit"
          />
        </div>

        <!-- List View -->
        <div v-else class="bg-surface-0 dark:bg-surface-800 rounded-xl shadow-sm border border-surface-100 dark:border-surface-700 overflow-x-auto">
          <table class="w-full border-collapse">
            <thead>
              <tr class="bg-surface-50 dark:bg-surface-700 border-b border-surface-200 dark:border-surface-600">
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">#</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">Name</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">Classification</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">Type</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">Polarity</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">Unit</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">Final Target</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">Frequency</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">Status</th>
                <th class="text-center py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(kpi, idx) in filteredKpis" :key="kpi.id"
                class="border-b border-surface-100 dark:border-surface-700 hover:bg-surface-50 dark:hover:bg-surface-700 transition-colors cursor-pointer"
                @click="navigateToDetail(kpi)"
              >
                <td class="py-3 px-4 text-sm text-surface-500">{{ idx + 1 }}</td>
                <td class="py-3 px-4">
                  <p class="text-sm font-medium text-surface-900 dark:text-surface-0 max-w-xs truncate">{{ kpi.name }}</p>
                  <p v-if="kpi.description" class="text-xs text-surface-500 truncate max-w-xs">{{ kpi.description }}</p>
                </td>
                <td class="py-3 px-4"><Tag :value="kpi.indicator_classification" :severity="classificationSeverity(kpi.indicator_classification)" class="text-xs" /></td>
                <td class="py-3 px-4 text-sm text-surface-700 dark:text-surface-300">{{ kpi.indicator_type }}</td>
                <td class="py-3 px-4">
                  <span :class="kpi.polarity === 'Positive' ? 'text-green-600' : 'text-red-600'" class="text-sm font-medium flex items-center gap-1">
                    <i :class="kpi.polarity === 'Positive' ? 'pi pi-arrow-up' : 'pi pi-arrow-down'" class="text-xs"></i>
                    {{ kpi.polarity }}
                  </span>
                </td>
                <td class="py-3 px-4 text-sm text-surface-700 dark:text-surface-300">{{ kpi.unit_of_measurement || '-' }}</td>
                <td class="py-3 px-4 text-sm font-semibold text-surface-800 dark:text-surface-100">{{ formatVal(kpi.final_target) }}</td>
                <td class="py-3 px-4 text-sm text-surface-600 dark:text-surface-400">{{ kpi.measurement_frequency || '-' }}</td>
                <td class="py-3 px-4"><Tag :value="listStatusLabel(kpi.status)" :severity="listStatusSeverity(kpi.status)" class="text-xs" /></td>
                <td class="py-3 px-4 relative" @click.stop>
                  <div class="flex items-center justify-center gap-1">
                    <Button icon="pi pi-eye" severity="info" text rounded size="small" v-tooltip.top="'View'" @click.stop="navigateToDetail(kpi)" />
                    <Button icon="pi pi-pencil" severity="warning" text rounded size="small" v-tooltip.top="'Edit'" @click.stop="navigateToEdit(kpi)" />
                    <Button icon="pi pi-trash" severity="danger" text rounded size="small" v-tooltip.top="'Delete'" @click.stop="confirmDelete(kpi)" />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>

    <!-- Delete Dialog -->
    <Dialog v-model:visible="deleteDialog" header="Confirm Delete" :style="{ width: '450px' }" modal>
      <div class="flex items-start gap-4">
        <div class="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
          <i class="pi pi-exclamation-triangle text-red-600"></i>
        </div>
        <div>
          <p class="text-surface-700 dark:text-surface-300">Are you sure you want to delete <strong>{{ selectedKpi?.name }}</strong>?</p>
          <p class="text-sm text-surface-500 mt-1">This action cannot be undone.</p>
        </div>
      </div>
      <template #footer>
        <div class="flex justify-end gap-2">
          <Button label="Cancel" severity="secondary" text @click="deleteDialog = false" />
          <Button label="Delete" icon="pi pi-trash" severity="danger" :loading="deleting" @click="deleteKpi" />
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import { useAuthStore } from '@/stores/auth'
import StrategicKpiService from '@/service/StrategicKpiService.js'
import StrategicKpiCard from '@/components/kpi/StrategicKpiCard.vue'

const router = useRouter()
const toast = useToast()
const authStore = useAuthStore()

const loading = ref(true)
const deleting = ref(false)
const deleteDialog = ref(false)
const selectedKpi = ref(null)
const viewMode = ref('grid')
const searchQuery = ref('')
const filterClassification = ref(null)
const filterType = ref(null)
const kpis = ref([])

const statistics = ref({ total: 0, strategic: 0, operational: 0, general: 0, composite: 0, simple: 0, positive_polarity: 0, negative_polarity: 0 })

const chartData = ref()
const chartOptions = ref({
  cutout: '60%', responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { enabled: true } },
  elements: { arc: { borderWidth: 0 } }
})

const buildChartData = () => ({
  labels: ['Strategic', 'Operational', 'General'],
  datasets: [{
    data: [statistics.value.strategic || 0, statistics.value.operational || 0, statistics.value.general || 0],
    backgroundColor: ['#6FCE74', '#2c8f6a', '#123C3F'],
    borderWidth: 0
  }]
})

const statCards = computed(() => [
  { label: 'Total KPIs',   value: statistics.value.total || 0,       bg: 'linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%)' },
  { label: 'Strategic',    value: statistics.value.strategic || 0,    bg: 'linear-gradient(135deg, #2c8f6a 0%, #1a4f4f 100%)' },
  { label: 'Operational',  value: statistics.value.operational || 0,  bg: 'linear-gradient(135deg, #1a4f4f 0%, #123C3F 100%)' },
  { label: 'General',      value: statistics.value.general || 0,      bg: 'linear-gradient(135deg, #123C3F 0%, #123C3F 100%)' }
])

const classificationOptions = [
  { label: 'All Classifications', value: null },
  { label: 'Strategic',   value: 'Strategic' },
  { label: 'Operational', value: 'Operational' },
  { label: 'General',     value: 'General' }
]
const typeOptions = [
  { label: 'All Types',  value: null },
  { label: 'Composite',  value: 'Composite' },
  { label: 'Simple',     value: 'Simple' }
]

const filteredKpis = computed(() => {
  let result = [...kpis.value]
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(k => k.name?.toLowerCase().includes(q) || k.description?.toLowerCase().includes(q))
  }
  if (filterClassification.value) result = result.filter(k => k.indicator_classification === filterClassification.value)
  if (filterType.value)           result = result.filter(k => k.indicator_type === filterType.value)
  return result
})

const classificationSeverity = (cls) =>
  ({ Strategic: 'info', Operational: 'warn', General: 'secondary' }[cls] || 'secondary')

const listStatusLabel = (status) =>
  ({ draft: 'Draft', pending: 'Pending Approval', approved: 'Approved', rejected: 'Rejected' }[status] || 'Draft')
const listStatusSeverity = (status) =>
  ({ draft: 'secondary', pending: 'warn', approved: 'success', rejected: 'danger' }[status] || 'secondary')

const formatVal = (val) => {
  if (val === null || val === undefined) return '-'
  return Number(val).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const navigateToCreate = () => router.push('/kpi/create')
const navigateToDetail = (kpi) => router.push(`/kpi/${kpi.id}`)
const navigateToEdit   = (kpi) => router.push(`/kpi/${kpi.id}/edit`)
const navigateToReview = (kpi) => router.push(`/kpi/${kpi.id}/review`)
const handleResubmit   = (kpi) => router.push(`/kpi/${kpi.id}/edit`)

const confirmDelete = (kpi) => { selectedKpi.value = kpi; deleteDialog.value = true }

const deleteKpi = async () => {
  deleting.value = true
  try {
    await StrategicKpiService.deleteKpi(selectedKpi.value.id)
    toast.add({ severity: 'success', summary: 'Success', detail: 'KPI deleted successfully', life: 3000 })
    deleteDialog.value = false
    await Promise.all([loadKpis(), loadStatistics()])
  } catch {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to delete KPI', life: 5000 })
  } finally {
    deleting.value = false
  }
}

const loadKpis = async () => {
  loading.value = true
  try {
    const response = await StrategicKpiService.getKpis({ per_page: 200 })
    const data = response?.data?.data || response?.data || []
    kpis.value = Array.isArray(data) ? data : (data?.data ?? [])
  } catch {
    kpis.value = []
  } finally {
    loading.value = false
  }
}

const loadStatistics = async () => {
  try {
    const response = await StrategicKpiService.getStatistics()
    statistics.value = response?.data?.data || response?.data || statistics.value
    chartData.value = buildChartData()
  } catch { /* silent */ }
}

onMounted(async () => {
  chartData.value = buildChartData()
  await Promise.all([loadKpis(), loadStatistics()])
})
</script>
