<template>
  <Card class="xl:col-span-2 dashboard-card">
    <template #header>
      <div class="flex items-center justify-between p-5 pb-0">
        <div class="flex items-center gap-3">
          <Avatar 
            icon="pi pi-chart-line" 
            class="performance-chart-avatar"
          />
          <div>
            <h3 class="text-lg font-semibold performance-chart-title">Performance Trends</h3>
            <p class="text-sm performance-chart-subtitle">Track progress over time</p>
          </div>
        </div>
        
        <SelectButton 
          v-model="chartViewMode" 
          :options="chartViewOptions" 
          optionLabel="label" 
          optionValue="value"
          class="text-xs"
          @change="$emit('view-mode-changed', chartViewMode)"
        />
      </div>
    </template>
    <template #content>
      <div class="px-5 pb-5">
        <Chart 
          type="line" 
          :data="chartData" 
          :options="chartOptions" 
          :height="300"
          class="w-full"
        />
        
        <!-- Chart Legend -->
        <div class="flex flex-wrap gap-4 mt-4 pt-4 performance-chart-legend">
          <div class="flex items-center gap-2">
            <div class="w-3 h-3 rounded-full bg-blue-500"></div>
            <span class="text-sm performance-legend-text">Completed</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-3 h-3 rounded-full bg-green-500"></div>
            <span class="text-sm performance-legend-text">Planned</span>
          </div>
          <div v-if="hasBudgetData" class="flex items-center gap-2">
            <div class="w-3 h-3 rounded-full bg-purple-500"></div>
            <span class="text-sm performance-legend-text">Budget</span>
          </div>
        </div>
      </div>
    </template>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'

// Props
const props = defineProps({
  progressData: {
    type: Array,
    default: () => [
      { name: 'Jan', completed: 65, planned: 70, budget: 80 },
      { name: 'Feb', completed: 72, planned: 75, budget: 85 },
      { name: 'Mar', completed: 68, planned: 72, budget: 78 },
      { name: 'Apr', completed: 85, planned: 80, budget: 90 },
      { name: 'May', completed: 78, planned: 85, budget: 82 },
      { name: 'Jun', completed: 92, planned: 90, budget: 95 }
    ]
  }
})

// Emits
const emit = defineEmits(['view-mode-changed'])

// Local refs
const chartViewMode = ref('monthly')

const chartViewOptions = [
  { label: 'Monthly', value: 'monthly' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Quarterly', value: 'quarterly' }
]

// Computed
const hasBudgetData = computed(() => props.progressData[0]?.budget !== undefined)

const chartData = computed(() => ({
  labels: props.progressData.map(item => item.name),
  datasets: [
    {
      label: 'Completed',
      data: props.progressData.map(item => item.completed),
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#3b82f6',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 2,
      pointRadius: 6
    },
    {
      label: 'Planned',
      data: props.progressData.map(item => item.planned),
      borderColor: '#10b981',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#10b981',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 2,
      pointRadius: 6
    },
    ...(hasBudgetData.value ? [{
      label: 'Budget',
      data: props.progressData.map(item => item.budget),
      borderColor: '#8b5cf6',
      backgroundColor: 'rgba(139, 92, 246, 0.1)',
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#8b5cf6',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 2,
      pointRadius: 6
    }] : [])
  ]
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    intersect: false,
    mode: 'index'
  },
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: '#ffffff',
      bodyColor: '#ffffff',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderWidth: 1
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: '#f3f4f6',
        drawBorder: false
      },
      ticks: {
        color: '#6b7280'
      }
    },
    x: {
      grid: {
        display: false
      },
      ticks: {
        color: '#6b7280'
      }
    }
  }
}
</script>

<style scoped>
.performance-chart-avatar {
  background: var(--p-primary-600);
  color: white;
}

.performance-chart-title {
  color: var(--theme-text-primary);
}

.performance-chart-subtitle {
  color: var(--theme-text-secondary);
}

.performance-chart-legend {
  border-top: 1px solid var(--theme-border-light);
}

.performance-legend-text {
  color: var(--theme-text-primary);
}
</style>
