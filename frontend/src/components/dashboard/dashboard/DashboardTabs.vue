<template>
  <div class="dashboard-tabs-shell">
    <Tabs v-model:value="selectedTabIndex" class="dash-tabs">
      <TabList class="flex gap-1 bg-transparent border-none flex-wrap">
        <Tab
          v-for="(tab, index) in accessibleTabs"
          :key="tab.id"
          :value="index"
          :disabled="loading"
          class="dash-tab-item"
        >
          <span class="flex items-center gap-2 py-2.5 px-3 md:px-4">
            <i :class="tab.icon" class="text-sm opacity-80" aria-hidden="true"></i>
            <span class="font-semibold text-sm whitespace-nowrap">{{ tab.label }}</span>
          </span>
        </Tab>
      </TabList>
    </Tabs>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  /** Active dashboard tab: executive | subsidiary | kpiDetail */
  activeTabId: { type: String, default: 'executive' },
  loading: { type: Boolean, default: false },
  userAccess: {
    type: Object,
    default: () => ({
      executive: true,
      subsidiary: true,
      kpiDetail: true,
    }),
  },
})

const emit = defineEmits(['update:activeTabId'])

const dashboardTabs = computed(() => [
  {
    id: 'executive',
    label: t('dashboard_tab_executive'),
    accessible: props.userAccess.executive !== false,
    icon: 'pi pi-th-large',
  },
  {
    id: 'subsidiary',
    label: t('dashboard_tab_subsidiary_bu'),
    accessible: props.userAccess.subsidiary !== false,
    icon: 'pi pi-building',
  },
  {
    id: 'kpiDetail',
    label: t('dashboard_tab_kpi_detail'),
    accessible: props.userAccess.kpiDetail !== false,
    icon: 'pi pi-list',
  },
])

const accessibleTabs = computed(() => dashboardTabs.value.filter((tab) => tab.accessible))

const accessibleIds = computed(() => accessibleTabs.value.map((t) => t.id))

const selectedTabIndex = ref(0)

watch(
  () => [props.activeTabId, accessibleIds.value.join('|')],
  () => {
    const ids = accessibleIds.value
    const i = ids.indexOf(props.activeTabId)
    selectedTabIndex.value = i >= 0 ? i : 0
  },
  { immediate: true },
)

watch(selectedTabIndex, (v) => {
  const id = accessibleIds.value[v]
  if (id && id !== props.activeTabId) {
    emit('update:activeTabId', id)
  }
})
</script>

<style scoped>
.dashboard-tabs-shell {
  padding: 0.35rem;
  overflow: hidden;
  border: 1px solid var(--p-surface-200);
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.82);
  box-shadow: var(--shadow-xs);
  backdrop-filter: blur(14px);
}

:deep(.dash-tabs .p-tablist) {
  background: transparent;
}

:deep(.dash-tabs .p-tab) {
  border: none;
  border: 1px solid transparent;
  margin: 0;
  border-radius: 0.75rem;
  background: transparent;
  color: var(--p-surface-500);
  transition:
    color 0.2s,
    border-color 0.2s,
    background-color 0.2s,
    box-shadow 0.2s;
}

:deep(.dash-tabs .p-tab:hover) {
  background: var(--p-surface-50);
  color: #1a4f4f;
}

:deep(.dash-tabs .p-tab.p-tab-active) {
  border-color: rgba(44, 143, 106, 0.18);
  background: #eefbea;
  color: #123c3f;
  box-shadow: 0 4px 12px -8px rgba(18, 60, 63, 0.55);
}

:deep(.dash-tabs .p-tabpanels) {
  display: none;
}
</style>

<!--
  Unscoped: ".app-dark :deep(...)" inside a scoped <style> never matches — .app-dark lives on
  <html>, outside this component's scoped subtree, so the scope attribute Vue appends to it can
  never be present there. See HomeView.vue for the fuller writeup of this compiler behavior.
-->
<style>
.app-dark .dash-tabs .p-tab.p-tab-active {
  border-color: rgba(111, 206, 116, 0.24);
  background: rgba(111, 206, 116, 0.12);
  color: #8fdb8f;
}

.app-dark .dashboard-tabs-shell {
  border-color: rgba(111, 206, 116, 0.12);
  background: rgba(18, 60, 63, 0.48);
}
</style>
