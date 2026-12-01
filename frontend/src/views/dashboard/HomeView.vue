
<script setup>
import { ref, onMounted } from 'vue'
import confetti from 'canvas-confetti'
import { useToast } from 'primevue/usetoast'

import WelcomeCard from '@/components/dashboard/home/WelcomeCard.vue'
import ProfileSidebar from '@/components/dashboard/home/ProfileSidebar.vue'
import SummaryStats from '@/components/dashboard/home/SummaryStats.vue'
import TasksNotifications from '@/components/dashboard/home/TasksNotifications.vue'
import Skeleton from 'primevue/skeleton'

import { fetchHome } from '@/service/HomeService.js'

const toast = useToast()

const loading = ref(true)

const tasks = ref([])
const notifications = ref([])
const profileData = ref({
  name: '',
  title: '',
  level: '',
  stats: [],
})

const summaryStats = ref([])

const welcome = ref({
  user_name: '',
  period_label: '',
  kpis_with_actuals: 0,
  pending_actuals: 0,
  active_projects: 0,
})

async function loadHome() {
  loading.value = true
  try {
    const data = await fetchHome()
    tasks.value = Array.isArray(data.tasks) ? data.tasks : []
    notifications.value = Array.isArray(data.notifications) ? data.notifications : []
    if (data.profile) {
      profileData.value = data.profile
    }
    summaryStats.value = Array.isArray(data.summary_stats) ? data.summary_stats : []
    if (data.welcome) {
      welcome.value = {
        user_name: data.welcome.user_name ?? '',
        period_label: data.welcome.period_label ?? '',
        kpis_with_actuals: Number(data.welcome.kpis_with_actuals ?? 0),
        pending_actuals: Number(data.welcome.pending_actuals ?? 0),
        active_projects: Number(data.welcome.active_projects ?? 0),
      }
    }
  } catch (e) {
    console.error(e)
    toast.add({
      severity: 'error',
      summary: 'Home',
      detail: e?.message || 'Could not load home data',
      life: 5000,
    })
  } finally {
    loading.value = false
  }
}

const updateTaskCount = () => {}

const markNotificationAsRead = () => {}

const viewStatDetails = (stat) => {
  console.log('View stat details:', stat)
}

onMounted(() => {
  loadHome()
  if (sessionStorage.getItem('just_logged_in') === '1') {
    sessionStorage.removeItem('just_logged_in')
    setTimeout(() => {
      confetti({
        particleCount: 160,
        spread: 80,
        origin: { y: 0.55 },
        colors: ['#6FCE74', '#2c8f6a', '#1a4f4f', '#123C3F', '#ffffff', '#a5b4fc'],
      })
    }, 400)
  }
})
</script>

<template>
  <div class="dashboard-layout home-page p-6 bg-surface-50 dark:bg-transparent min-h-screen transition-colors duration-300">
    <div
      v-if="loading"
      class="home-grid home-skeleton grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 mx-auto max-w-[1600px] w-full relative z-[1]"
      aria-busy="true"
      aria-live="polite"
    >
      <Skeleton height="148px" class="lg:col-span-8 w-full rounded-2xl" />
      <Skeleton height="420px" class="lg:col-span-4 lg:row-span-4 w-full rounded-2xl max-lg:h-72" />
      <div class="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Skeleton v-for="n in 4" :key="n" height="160px" class="w-full rounded-xl" />
      </div>
      <Skeleton height="280px" class="lg:col-span-8 w-full rounded-2xl" />
    </div>

    <div v-else class="home-grid grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 mx-auto max-w-[1600px] w-full relative z-[1]">
      <WelcomeCard
        :user-name="welcome.user_name || '—'"
        :period-label="welcome.period_label"
      />

      <ProfileSidebar :profile="profileData" />

      <SummaryStats :summary-stats="summaryStats" @view-stat-details="viewStatDetails" />

      <TasksNotifications
        :tasks="tasks"
        :notifications="notifications"
        :notifications-loading="loading"
        @task-updated="updateTaskCount"
        @notification-read="markNotificationAsRead"
        @view-all-notifications="() => {}"
      />
    </div>
  </div>
</template>

<style scoped>
.dashboard-layout {
  min-height: 100vh;
  font-family: var(--font-primary, 'Cairo', sans-serif);
}

@media (max-width: 1024px) {
  .home-grid {
    gap: 1rem;
  }
}

@media (max-width: 768px) {
  .dashboard-layout.home-page {
    padding: 0.75rem;
  }

  .home-grid {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }

  .col-span-8,
  .col-span-4 {
    grid-column: span 1;
  }
}

@media (max-width: 640px) {
  .dashboard-layout.home-page {
    padding: 0.5rem;
  }

  .home-grid {
    gap: 0.5rem;
  }
}

@media (prefers-contrast: high) {
  .dashboard-layout.home-page {
    background: white;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dashboard-layout *,
  .dashboard-layout *::before,
  .dashboard-layout *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>

<!--
  Unscoped on purpose: Vue's scoped-CSS compiler mis-parses ":global(.app-dark) .foo { }" as
  scoped selectors mixed with :global() and drops the ".foo" part entirely (verified against
  the compiled output), so dark-mode overrides here have to live outside `scoped` instead.
-->
<style>
.app-dark .dashboard-layout.home-page {
  background:
    radial-gradient(ellipse 90% 60% at 50% -20%, rgba(111, 206, 116, 0.08), transparent 60%),
    #0b0c10;
}

@media (prefers-contrast: high) {
  .app-dark .dashboard-layout.home-page {
    background: #000000;
  }
}
</style>
