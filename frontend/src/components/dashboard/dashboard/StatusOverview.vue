<template>
  <Card v-if="statusDistribution" class="dashboard-card">
    <template #header>
      <div class="flex items-center gap-3 p-5 pb-0">
        <Avatar 
          icon="pi pi-chart-pie" 
          class="status-overview-avatar"
        />
        <div>
          <h3 class="text-lg font-semibold status-overview-title">Status Overview</h3>
          <p class="text-sm status-overview-subtitle">Current distribution</p>
        </div>
      </div>
    </template>
    <template #content>
      <div class="px-5 pb-5">
        <Chart 
          type="doughnut" 
          :data="pieChartData" 
          :options="pieChartOptions" 
          :height="300"
        />
        
        <!-- Status Legend -->
        <div class="space-y-2 mt-4 pt-4 status-overview-legend">
          <div 
            v-for="(item, index) in statusDistribution" 
            :key="index" 
            class="flex items-center justify-between py-2 px-3 rounded-lg status-item transition-colors cursor-pointer"
            @click="$emit('status-clicked', item)"
          >
            <div class="flex items-center gap-3">
              <div 
                class="w-3 h-3 rounded-full" 
                :style="{ backgroundColor: item.color }"
              ></div>
              <span class="text-sm font-medium status-item-text">{{ item.name }}</span>
            </div>
            <Tag :value="`${item.value}%`" severity="secondary" rounded />
          </div>
        </div>
      </div>
    </template>
  </Card>
</template>

<script setup>
import { computed } from 'vue'

// Props
const props = defineProps({
  statusDistribution: {
    type: Array,
    default: () => [
      { name: 'Completed', value: 45, color: '#10b981' },
      { name: 'In Progress', value: 35, color: '#3b82f6' },
      { name: 'Planning', value: 15, color: '#f59e0b' },
      { name: 'On Hold', value: 5, color: '#ef4444' }
    ]
  }
})

// Emits
const emit = defineEmits(['status-clicked'])

// Computed
const pieChartData = computed(() => ({
  labels: props.statusDistribution?.map(item => item.name) || [],
  datasets: [{
    data: props.statusDistribution?.map(item => item.value) || [],
    backgroundColor: props.statusDistribution?.map(item => item.color) || [],
    borderWidth: 3,
    borderColor: '#ffffff',
    hoverBorderWidth: 4
  }]
}))

const pieChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: '#ffffff',
      bodyColor: '#ffffff'
    }
  }
}
</script>

<style scoped>
.status-overview-avatar {
  background: var(--p-primary-600);
  color: white;
}

.status-overview-title {
  color: var(--theme-text-primary);
}

.status-overview-subtitle {
  color: var(--theme-text-secondary);
}

.status-overview-legend {
  border-top: 1px solid var(--theme-border-light);
}

.status-item {
  background: var(--theme-bg-secondary);
}

.status-item:hover {
  background: var(--theme-bg-hover);
}

.status-item-text {
  color: var(--theme-text-primary);
}
</style>
