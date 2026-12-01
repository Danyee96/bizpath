<script setup>
import AppConfig from '@/layout/common/AppConfig.vue';
import CompactLanguageSwitcher from '@/components/ui/CompactLanguageSwitcher.vue';
import { useLayout } from '@/layout/common/composables/layout';
import { useAuthStore } from '@/stores/auth';
import { useNotificationsStore } from '@/stores/notifications';
import { computed, ref, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import NotificationsDropdown from './NotificationsDropdown.vue';
import ProfileDropdown from './ProfileDropdown.vue';
import RightMenu from './RightMenu.vue';
import DashboardBreadcrumb from './DashboardBreadcrumb.vue';
import { useI18n } from 'vue-i18n';
import { Menu, Search } from 'lucide-vue-next';

const { t } = useI18n();

const search = ref('');
const rightMenuRef = ref(null);
const authStore = useAuthStore();
const notificationsStore = useNotificationsStore();
const { unreadCount } = storeToRefs(notificationsStore);

onMounted(() => {
    notificationsStore.refreshSummary();
});

const userInitials = computed(() => {
    const first = authStore.user?.first_name?.[0] || '';
    const last = authStore.user?.last_name?.[0] || '';
    return (first + last).toUpperCase() || 'T';
});

const { toggleConfigSidebar, calculatedMenuMode, toggleMenuState } = useLayout();
const rightMenuOpen = ref(false);

const toggleRightMenu = () => {
    rightMenuRef.value?.toggle();
};
</script>

<template>
    <header
        :class="[
            'md:max-h-16 py-4 flex md:flex-row flex-col items-center justify-between gap-3 border-b px-4',
            calculatedMenuMode === 'overlay' || calculatedMenuMode === 'static' ? 'md:ps-4' : 'md:ps-6',
        ]"
    >
        <div class="flex min-w-0 flex-1 items-center">
            <div class="hidden items-center md:flex">
                    <template v-if="calculatedMenuMode === 'overlay' || calculatedMenuMode === 'static'">
                    <button type="button" @click="toggleMenuState" class="cursor-pointer w-9 h-9 flex items-center justify-center rounded-apple-md border hover:bg-surface-100 dark:hover:bg-surface-800 transition-all duration-300">
                        <Menu class="w-5 h-5 text-surface-700 dark:text-surface-200" aria-hidden="true" />
                    </button>
                    <Divider layout="vertical" />
                </template>
            </div>
            <div class="font-medium md:text-base text-xl">
                <!-- {{ pageTitle }} -->
                  <DashboardBreadcrumb />
            </div>
        </div>

        <div class="flex items-center md:flex-row flex-col gap-2 md:gap-4">
            <!-- Search -->
            <IconField class="hidden md:block">
                <InputIcon>
                    <Search class="w-[1.125rem] h-[1.125rem] text-surface-500 opacity-70" aria-hidden="true" />
                </InputIcon>
                <InputText v-model="search" :placeholder="t('header_search_placeholder')" />
            </IconField>
            <div class="flex items-center gap-2 md:gap-4">
                <button type="button" @click="toggleMenuState" class="md:hidden cursor-pointer w-9 h-9 flex items-center justify-center rounded-apple-md border hover:bg-surface-100 dark:hover:bg-surface-800 transition-all duration-300">
                    <Menu class="w-5 h-5 text-surface-700 dark:text-surface-200" aria-hidden="true" />
                </button>
                
                <!-- Language Switcher - Always visible -->
                <CompactLanguageSwitcher />
                
                <button
                    type="button"
                    @click="toggleConfigSidebar"
                    :aria-label="t('Settings')"
                    class="w-9 h-9 flex items-center justify-center rounded-apple-md border hover:bg-surface-100 dark:hover:bg-surface-800 transition-all duration-300"
                >
                    <i class="pi pi-cog !text-base !leading-none text-surface-700 dark:text-surface-200" />
                </button>
                <AppConfig />
                <!-- Notifications -->
                <div class="relative">
                    <a v-styleclass="{ selector: '@next', enterFromClass: 'hidden', enterActiveClass: 'animate-scalein', leaveActiveClass: 'animate-fadeout', leaveToClass: 'hidden', hideOnOutsideClick: true }">
                        <span class="relative inline-flex">
                            <Button icon="pi pi-bell" severity="secondary" outlined class="!aspect-square" />
                            <span
                                v-if="unreadCount > 0"
                                class="pointer-events-none absolute -top-1 -end-1 min-w-[1.125rem] h-[1.125rem] px-[5px] rounded-full bg-red-500 text-[10px] font-bold leading-[1.125rem] text-white text-center shadow-sm"
                            >
                                {{ unreadCount > 99 ? '99+' : unreadCount }}
                            </span>
                        </span>
                    </a>
                    <div class="absolute end-0 top-auto z-[999] mt-2 hidden min-w-72">
                        <NotificationsDropdown class="w-full sm:w-[22rem]" />
                    </div>
                </div>
                <!-- Profile -->
                <div class="relative">
                    <a v-styleclass="{ selector: '@next', enterFromClass: 'hidden', enterActiveClass: 'animate-scalein', leaveActiveClass: 'animate-fadeout', leaveToClass: 'hidden', hideOnOutsideClick: true }">
                        <img
                            v-if="authStore.user?.avatar_url"
                            :src="authStore.user.avatar_url"
                            :alt="t('profile_photo_alt')"
                            class="rounded-apple-md w-10 h-10 cursor-pointer block object-cover"
                        />
                        <div
                            v-else
                            class="rounded-apple-md w-10 h-10 cursor-pointer flex items-center justify-center text-sm font-bold text-white select-none"
                            style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);"
                        >
                            {{ userInitials }}
                        </div>
                    </a>
                    <div class="absolute end-0 top-full z-[999] mt-2 hidden">
                        <ProfileDropdown class="w-52" />
                    </div>
                </div>

                <!-- <Button @click="toggleRightMenu" icon="pi pi-align-right" severity="secondary" outlined class="!aspect-square" /> -->
                <RightMenu ref="rightMenuRef" :open="rightMenuOpen" @toggle="(value) => (rightMenuOpen = value)" />
            </div>
        </div>
    </header>
</template>
