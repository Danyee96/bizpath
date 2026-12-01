<template>
  <Card class="dashboard-card">
    <template #header>
      <div class="flex items-center justify-between p-5 pb-0">
        <div class="flex items-center gap-3">
          <Avatar 
            icon="pi pi-table" 
            class="data-table-avatar"
          />
          <div>
            <h3 class="text-lg font-semibold data-table-title">{{ title }} Details</h3>
            <p class="text-sm data-table-subtitle">Detailed view of current {{ title.toLowerCase() }}</p>
          </div>
        </div>
        
        <div class="flex gap-2">
          <Button 
            icon="pi pi-refresh" 
            severity="secondary" 
            text 
            rounded
            @click="$emit('refresh-data')"
            :loading="refreshing"
          />
          <Button 
            icon="pi pi-cog" 
            severity="secondary" 
            text 
            rounded
            @click="$emit('open-settings')"
          />
        </div>
      </div>
    </template>
    <template #content>
      <div class="p-5">
        <DataTable 
          :value="data" 
          :paginator="true" 
          :rows="10"
          :loading="loading"
          stripedRows
          showGridlines
          responsiveLayout="scroll"
          class="p-datatable-sm"
        >
          <Column field="name" header="Name" sortable>
            <template #body="slotProps">
              <div class="flex items-center gap-3">
                <Avatar 
                  :label="slotProps.data.name.charAt(0)" 
                  class="bg-gradient-to-r from-green-500 to-green-600 text-white text-sm" 
                  size="small"
                />
                <span class="font-medium data-table-item-name">{{ slotProps.data.name }}</span>
              </div>
            </template>
          </Column>
          
          <Column field="status" header="Status" sortable>
            <template #body="slotProps">
              <Tag 
                :value="slotProps.data.status" 
                :severity="getStatusSeverity(slotProps.data.status)"
                rounded
              />
            </template>
          </Column>
          
          <Column field="progress" header="Progress" sortable>
            <template #body="slotProps">
              <div class="flex items-center gap-3">
                <ProgressBar 
                  :value="slotProps.data.progress" 
                  class="flex-1"
                  :showValue="false"
                  style="height: 6px"
                />
                <span class="text-sm font-medium text-gray-700">{{ slotProps.data.progress }}%</span>
              </div>
            </template>
          </Column>
          
          <Column field="priority" header="Priority" sortable>
            <template #body="slotProps">
              <Tag 
                :value="slotProps.data.priority" 
                :severity="getPrioritySeverity(slotProps.data.priority)"
                rounded
              />
            </template>
          </Column>
          
          <Column field="dueDate" header="Due Date" sortable>
            <template #body="slotProps">
              <span class="text-sm data-table-date">{{ formatDate(slotProps.data.dueDate) }}</span>
            </template>
          </Column>
          
          <Column header="Actions" style="min-width: 120px">
            <template #body="slotProps">
              <div class="flex gap-1">
                <Button 
                  icon="pi pi-eye" 
                  severity="info" 
                  text 
                  rounded 
                  size="small"
                  @click="$emit('view-details', slotProps.data)"
                />
                <Button 
                  icon="pi pi-pencil" 
                  severity="warning" 
                  text 
                  rounded 
                  size="small"
                  @click="$emit('edit-item', slotProps.data)"
                />
                <Button 
                  icon="pi pi-trash" 
                  severity="danger" 
                  text 
                  rounded 
                  size="small"
                  @click="$emit('delete-item', slotProps.data)"
                />
              </div>
            </template>
          </Column>
        </DataTable>
      </div>
    </template>
  </Card>
</template>

<script setup>
// Props
defineProps({
  title: {
    type: String,
    default: 'Items'
  },
  data: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  },
  refreshing: {
    type: Boolean,
    default: false
  }
})

// Emits
defineEmits(['refresh-data', 'open-settings', 'view-details', 'edit-item', 'delete-item'])

// Methods
const getStatusSeverity = (status) => {
  switch (status.toLowerCase()) {
    case 'completed': return 'success'
    case 'in progress': return 'info'
    case 'planning': return 'warning'
    case 'on hold': return 'danger'
    default: return 'secondary'
  }
}

const getPrioritySeverity = (priority) => {
  switch (priority.toLowerCase()) {
    case 'high': return 'danger'
    case 'medium': return 'warning'
    case 'low': return 'success'
    default: return 'secondary'
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<style scoped>
.data-table-avatar {
  background: var(--p-primary-600);
  color: white;
}

.data-table-title {
  color: var(--theme-text-primary);
}

.data-table-subtitle {
  color: var(--theme-text-secondary);
}

.data-table-item-name {
  color: var(--theme-text-primary);
}

.data-table-date {
  color: var(--theme-text-primary);
}

/* Data table styling with CSS variables */
:deep(.p-datatable .p-datatable-header) {
  background: var(--theme-bg-secondary);
  border: 1px solid var(--theme-border-light);
  border-bottom: none;
}

:deep(.p-datatable .p-datatable-tbody > tr:nth-child(odd)) {
  background: var(--theme-bg-secondary);
}

:deep(.p-datatable .p-datatable-tbody > tr:hover) {
  background: var(--theme-bg-hover);
}

/* Progress bar using primary colors */
:deep(.p-progressbar .p-progressbar-value) {
  background: var(--p-primary-600);
}
</style>
