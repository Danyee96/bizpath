<script setup>
import { computed, provide, watchEffect } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { SUBSIDIARY_ROLE_NAME } from '@/composables/useSubsidiaryRoleTheme';
import { useLayout } from '@/layout/common/composables/layout';
import { useDirection } from '@/composables/useDirection';
import DashboardBreadcrumb from './DashboardBreadcrumb.vue';
import DashboardHeader from './DashboardHeader.vue';
import DashboardSidebar from './DashboardSidebar.vue';

const auth = useAuthStore();
const { menuMode } = useLayout();
const { getFlexDirection } = useDirection();

const subsidiaryThemeActive = computed(() => auth.hasRole(SUBSIDIARY_ROLE_NAME));
provide('subsidiaryThemeActive', subsidiaryThemeActive);

watchEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('subsidiary-role-theme', subsidiaryThemeActive.value);
});
</script>

<template>
    <div 
        :class="[
            'h-dvh relative flex overflow-hidden',
            subsidiaryThemeActive ? 'bg-slate-100 dark:bg-slate-950' : 'bg-primary-50 dark:bg-surface-950',
            menuMode === 'horizontal' ? 'flex-col' : getFlexDirection('flex-row'),
        ]"
    >
        <DashboardSidebar />
        <main :class="['flex-1 max-w-[1720px] w-full mx-auto flex flex-col transition-all duration-300 h-full rounded-3xl overflow-hidden shadow-stroke']">
            <DashboardHeader />
            <!-- <DashboardBreadcrumb /> -->
            <div class="flex-1 overflow-auto">
                <router-view />
            </div>
        </main>
        <Toast position="top-center" />
    </div>
</template>
