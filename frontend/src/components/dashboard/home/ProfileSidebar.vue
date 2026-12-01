<template>
  <Card class="lg:col-span-4 lg:row-span-4 profile-sidebar animate-slide-in dashboard-column-card rounded-2xl bg-white dark:bg-gradient-to-b dark:from-[#163f3f] dark:to-[#0d0f32] border border-surface-100 dark:border-[#6FCE74]/20 shadow-[0_12px_40px_-14px_rgba(13,14,46,0.14),0_4px_12px_-4px_rgba(111, 206, 116,0.06)] dark:shadow-[0_14px_52px_-8px_rgba(0,0,0,0.55),0_0_0_1px_rgba(111, 206, 116,0.14)]">
    <template #content>
      <div class="p-3 sm:p-4 lg:p-6">
        <!-- Profile Info -->
        <div class="text-center mb-4 sm:mb-6 lg:mb-8">
          <div class="relative inline-block mb-2 sm:mb-3 lg:mb-4">
            <Avatar 
              icon="pi pi-user" 
              size="xlarge" 
              class="profile-avatar-gradient shadow-lg ring-4 ring-[#6FCE74]/25 dark:ring-[#7c82ff]/35"
            />
            <div 
              class="absolute -bottom-0.5 lg:-bottom-1 -end-0.5 lg:-end-1 w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6 bg-green-500 rounded-full border-2 sm:border-3 lg:border-4 border-white dark:border-surface-800 flex items-center justify-center"
            >
              <div class="w-1 sm:w-1.5 lg:w-2 h-1 sm:h-1.5 lg:h-2 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>
          <h3 class="font-bold mb-1 text-base sm:text-lg lg:text-xl text-surface-900 dark:text-surface-100">{{ profile.name }}</h3>
          <p class="text-surface-500 dark:text-surface-400 text-xs sm:text-sm mb-1 sm:mb-2">{{ roleLabel }}</p>
          <div 
            class="inline-block px-2 lg:px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-[#2c8f6a]/25 text-[#2c8f6a] dark:text-[#b8bbf0]"
          >
            {{ roleLabel }}
          </div>
        </div>

        <!-- Profile Stats -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4 text-sm mb-3 sm:mb-4 lg:mb-6">
          <div v-for="(stat, index) in profile.stats" :key="index" 
               class="stat-mini-card p-2 lg:p-3 rounded-xl border transition-all duration-300 bg-surface-50 dark:bg-surface-800/80 border-surface-100 dark:border-surface-700">
            <span class="text-surface-500 dark:text-surface-400 block text-xs font-medium">{{ statLabel(stat) }}</span>
            <span class="text-surface-800 dark:text-surface-200 font-bold block text-xs lg:text-sm">{{ statValue(stat) }}</span>
          </div>
        </div>

        <!-- Calendar Section -->
        <DualCalendarWidget />
      </div>
    </template>
  </Card>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Card from 'primevue/card'
import Avatar from 'primevue/avatar'
import DualCalendarWidget from './DualCalendarWidget.vue'
import { dbRoleNameToMatrixKey } from '@/views/user-management/roleCatalog.js'

const props = defineProps({
  profile: {
    type: Object,
    default: () => ({
      name: 'Mr. Ahmed',
      title: 'Project Manager',
      level: 'Senior Level',
      stats: [
        { label_key: 'profile_stat_scorecards', value: '15', value_suffix_key: 'profile_suffix_active' },
        { label_key: 'profile_stat_joined', value: '2020' },
        { label_key: 'profile_stat_email', value: 'xxxx@gmail.com' },
        { label_key: 'profile_stat_phone', value: '+966500000000' },
      ],
    }),
  },
})

const { t } = useI18n()

const roleLabel = computed(() => {
  const title = props.profile?.title
  if (!title) {
    return ''
  }
  const mk = dbRoleNameToMatrixKey[title]
  if (mk) {
    return t(`role_${mk}`)
  }
  if (title === 'Member') {
    return t('role_member')
  }
  return title
})

function statLabel (stat) {
  return stat.label_key ? t(stat.label_key) : (stat.label ?? '')
}

function statValue (stat) {
  if (stat.value_suffix_key && stat.value != null && stat.value !== '' && stat.value !== '—') {
    return t(stat.value_suffix_key, { n: stat.value })
  }
  return stat.value ?? ''
}
</script>

<style scoped>
.profile-sidebar {
  box-shadow: var(--shadow-sm);
  transition:
    box-shadow var(--duration-base) var(--ease-standard),
    border-color var(--duration-base) var(--ease-standard);
  position: sticky;
  top: 1.5rem;
}

.profile-sidebar:hover {
  box-shadow: var(--shadow-md);
}

.animate-slide-in {
  animation: slideInRight 0.6s ease-out;
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

:deep(.p-card-content) {
  padding: 0 !important;
}

/* Global .p-avatar uses !important — gradient must win so icon + fill stay visible in light/dark */
.profile-avatar-gradient {
  width: 5rem !important;
  height: 5rem !important;
  font-size: 1.5rem !important;
}

:deep(.profile-avatar-gradient.p-avatar) {
  background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%) !important;
  color: #ffffff !important;
  border: 1px solid rgba(124, 130, 255, 0.35);
}

:deep(.profile-avatar-gradient.p-avatar .p-avatar-icon) {
  color: #ffffff !important;
}

.stat-mini-card {
  transition:
    box-shadow var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard),
    background var(--duration-fast) var(--ease-standard);
}

.stat-mini-card:hover {
  border-color: rgba(111, 206, 116, 0.4) !important;
  box-shadow: var(--shadow-sm);
  background: rgba(111, 206, 116, 0.06) !important;
}

:deep(.profile-sidebar .p-avatar:not(.profile-avatar-gradient)) {
  font-size: 1rem;
  border-radius: 10px;
}

:deep(.p-tag) {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
}

@media (max-width: 1024px) {
  .profile-sidebar {
    position: static;
  }
}

@media (max-width: 768px) {
  .profile-sidebar {
    position: static;
    top: auto;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .animate-slide-in {
    animation: none;
  }
  
  .profile-sidebar {
    transition: none;
  }
}
</style>

<!-- Unscoped: see HomeView.vue — :global(.app-dark) inside scoped <style> silently drops. -->
<style>
.app-dark .profile-sidebar .stat-mini-card {
  background: rgba(22, 24, 72, 0.94);
  border-color: rgba(111, 206, 116, 0.22);
}
</style>
