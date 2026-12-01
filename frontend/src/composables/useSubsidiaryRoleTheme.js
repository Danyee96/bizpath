import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

/** IAM role name for subsidiary-scoped UI theming (must match `roles.name` in the database). */
export const SUBSIDIARY_ROLE_NAME = 'Subsidiary User'

/**
 * Theme accents for users with the Subsidiary role — slate/gray chrome vs default indigo.
 */
export function useSubsidiaryRoleTheme() {
  const auth = useAuthStore()

  const isSubsidiaryRoleUser = computed(() => auth.hasRole(SUBSIDIARY_ROLE_NAME))

  const accentIconClass = computed(() =>
    isSubsidiaryRoleUser.value
      ? 'text-slate-600 dark:text-slate-400'
      : 'text-[#6FCE74]',
  )

  const chartBarBackgrounds = computed(() =>
    isSubsidiaryRoleUser.value
      ? ['#64748b', '#475569', '#94a3b8', '#334155', '#cbd5e1']
      : ['#6FCE74', '#3b82f6', '#f59e0b', '#8b5cf6', '#64748b'],
  )

  const lineChartAccent = computed(() => (isSubsidiaryRoleUser.value ? '#64748b' : '#6FCE74'))

  const tableScoreClass = computed(() =>
    isSubsidiaryRoleUser.value
      ? 'text-slate-700 dark:text-slate-300'
      : 'text-[#2c8f6a] dark:text-[#8fdb8f]',
  )

  return {
    isSubsidiaryRoleUser,
    accentIconClass,
    chartBarBackgrounds,
    lineChartAccent,
    tableScoreClass,
  }
}
