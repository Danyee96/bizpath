<template>
  <div class="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6">
    <OrganizationHeader
      :view-mode="viewMode"
      @update:view-mode="viewMode = $event"
      @add-unit="showAddDialog = true"
    />

    <OrganizationFilters
      v-model:search-query="searchQuery"
      v-model:selected-departments="selectedDepartments"
      v-model:status-filter="statusFilter"
    />

    <!-- Chart View -->
    <OrganizationChart
      v-if="viewMode === 'chart'"
      :search-query="searchQuery"
      :selected-departments="selectedDepartments"
      :status-filter="statusFilter"
      :loading="loading"
      @edit-unit="openEditDialog"
      @add-sub-unit="openAddSubUnit"
      @view-bsc="openBsc"
    />

    <!-- Table View -->
    <OrganizationTable
      v-else-if="viewMode === 'table'"
      :loading="loading"
      :status-filter="statusFilter"
      @view-unit-details="openDetailsDialog"
      @edit-unit="openEditDialog"
      @add-sub-unit="openAddSubUnit"
      @view-bsc="openBsc"
    />

    <!-- Cards View -->
    <OrganizationCards
      v-else
      :search-query="searchQuery"
      :selected-departments="selectedDepartments"
      :status-filter="statusFilter"
      :loading="loading"
      @view-unit-details="openDetailsDialog"
      @edit-unit="openEditDialog"
      @add-sub-unit="openAddSubUnit"
      @view-bsc="openBsc"
    />

    <!-- Dialogs -->
    <UnitsAddDialog
      v-model:visible="showAddDialog"
      @submit="handleAddUnit"
    />

    <UnitsEditDialog
      v-model:visible="showEditDialog"
      :unit="selectedUnit"
      @submit="handleEditUnit"
      @delete="handleDeleteUnit"
    />

    <UnitsDetailsDialog
      v-model:visible="showDetailsDialog"
      :unit="selectedUnit"
      @edit="openEditDialogFromDetails"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import OrganizationHeader from '@/components/organization/OrganizationHeader.vue'
import OrganizationFilters from '@/components/organization/OrganizationFilters.vue'
import OrganizationChart from '@/components/organization/OrganizationChart.vue'
import OrganizationTable from '@/components/organization/OrganizationTable.vue'
import OrganizationCards from '@/components/organization/OrganizationCards.vue'
import UnitsAddDialog from '@/components/bsc/BscDialog.vue'
import UnitsEditDialog from '@/components/organization/UnitsEditDialog.vue'
import UnitsDetailsDialog from '@/components/organization/UnitsDetailsDialog.vue'
import { loadBscUnits } from '@/service/bscStore'

const viewMode = ref('chart')
const searchQuery = ref('')
const selectedDepartments = ref([])
const statusFilter = ref('all')
const loading = ref(true)

const router = useRouter()

const refreshOrgUnits = async () => {
  loading.value = true
  try {
    await loadBscUnits(true)
  } finally {
    loading.value = false
  }
}

const openBsc = (unit) => {
  const id = unit?.id || 'u-001'
  router.push(`/bsc/${id}`)
}

const showAddDialog = ref(false)
const showEditDialog = ref(false)
const showDetailsDialog = ref(false)
const selectedUnit = ref(null)

onMounted(() => refreshOrgUnits())

const openDetailsDialog = (unit) => { selectedUnit.value = unit; showDetailsDialog.value = true }
const openEditDialog = (unit) => { selectedUnit.value = unit; showEditDialog.value = true }
const openAddSubUnit = (unit) => { selectedUnit.value = unit; showAddDialog.value = true }
const openEditDialogFromDetails = () => { showDetailsDialog.value = false; showEditDialog.value = true }

const handleAddUnit = async () => {
  await refreshOrgUnits()
}
const handleEditUnit = (data) => { console.log('Edit unit:', data) }
const handleDeleteUnit = (unit) => { console.log('Delete unit:', unit) }
</script>
