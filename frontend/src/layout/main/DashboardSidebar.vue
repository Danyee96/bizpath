<script setup>
import bizpathLogo from '@/assets/images/logo/bizpath-logo-light.webp';
import { computed, inject } from 'vue';
import { useLayout } from '@/layout/common/composables/layout';
import { useMenu } from '@/layout/main/menu';
import Sidebar from '@/layout/main/sidebar';
import { useRoute, useRouter } from 'vue-router';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useAuthStore } from '@/stores/auth';
import { goToSite } from '@/site/siteUrl';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const { calculatedMenuMode, menuState } = useLayout();
const { t } = useI18n();
const { menuItems, bottomMenuItems } = useMenu();

const subsidiaryThemeActive = inject('subsidiaryThemeActive', computed(() => false));

const isLoggingOut = ref(false);

const handleLogout = async () => {
    if (isLoggingOut.value) return;
    isLoggingOut.value = true;
    try {
        await auth.logout();
        goToSite();
    } finally {
        isLoggingOut.value = false;
    }
};
</script>

<template>
    <Sidebar>
        <!-- Header -->
        <!-- <Sidebar.Header>
            <RouterLink to="/" class="flex items-center gap-2 text-white">
                <div class="flex items-center justify-center">
                    <Logo class="h-full w-auto" />
                </div>
                <span class="text-lg font-bold uppercase">BizPath</span>
            </RouterLink>
        </Sidebar.Header> -->
                <Sidebar.Header>
            <RouterLink 
                to="/" 
                class="flex w-full items-center justify-center py-4 px-3"
                exact-active-class=""
            >
                <div class="flex w-full flex-col items-center justify-center gap-3 overflow-hidden">
                    <img
                        :src="bizpathLogo"
                        alt="BizPath"
                        :class="{
                            'h-6 w-auto max-w-full': menuState === 'collapsed',
                            'h-12 w-auto max-w-[180px]': menuState !== 'collapsed'
                        }"
                        :style="{
                            objectFit: 'contain',
                            filter: subsidiaryThemeActive ? 'drop-shadow(0 2px 8px rgba(100, 116, 139, 0.35))' : 'drop-shadow(0 2px 8px rgba(111, 206, 116, 0.25))'
                        }"
                    />
                    <!-- Animated border line -->
                    <div class="sidebar-divider-wrap" :class="{ 'sidebar-divider-wrap--subsidiary': subsidiaryThemeActive }">
                        <div class="sidebar-divider-line" :class="{ 'sidebar-divider-line--subsidiary': subsidiaryThemeActive }" />
                    </div>
                </div>
            </RouterLink>
        </Sidebar.Header>
        <!-- Main content area: scrollable top menu + sticky bottom menu -->
        <div class="flex-1 flex flex-col min-h-0 overflow-hidden">

            <!-- Scrollable main menu -->
            <div class="flex-1 overflow-y-auto overflow-x-hidden">
                <Sidebar.Content v-if="calculatedMenuMode !== 'slim' && calculatedMenuMode !== 'compact' && calculatedMenuMode !== 'horizontal'">
                    <Sidebar.Group>
                        <Sidebar.GroupContent>
                            <Sidebar.Menu>
                                <template v-for="item in menuItems" :key="item.label">
                                    <!-- Section separator / label -->
                                    <li v-if="item.separator"
                                        class="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-widest text-white/40 select-none">
                                        {{ item.label }}
                                    </li>
                                    <!-- Direct nav item -->
                                    <Sidebar.MenuItem v-else>
                                        <Sidebar.MenuButton :href="item.url" :target="item.target" :to="item.to" :is-active="route.path === item.to" :is-first="true">
                                            <i :class="item.icon" class="!leading-none !text-sm" />
                                            <span>{{ item.label }}</span>
                                        </Sidebar.MenuButton>
                                    </Sidebar.MenuItem>
                                </template>
                            </Sidebar.Menu>
                        </Sidebar.GroupContent>
                    </Sidebar.Group>
                </Sidebar.Content>
                <Sidebar.Content v-else>
                    <Sidebar.Group>
                        <Sidebar.GroupContent>
                            <Sidebar.Menu>
                                <template v-for="item in menuItems" :key="item.label">
                                    <Sidebar.MenuItem v-if="!item.separator">
                                        <Sidebar.Popover :placement="calculatedMenuMode === 'horizontal' ? 'bottom' : 'right'">
                                            <template #trigger>
                                                <Sidebar.MenuButton :href="item.url" :target="item.target" :to="item.to" :isActive="route.path === item.to" :tooltip-value="(calculatedMenuMode === 'compact' || calculatedMenuMode === 'slim') ? item.label : ''">
                                                    <i :class="item.icon" class="!leading-none !text-sm" />
                                                    <span>{{ item.label }}</span>
                                                </Sidebar.MenuButton>
                                            </template>
                                        </Sidebar.Popover>
                                    </Sidebar.MenuItem>
                                </template>
                            </Sidebar.Menu>
                        </Sidebar.GroupContent>
                    </Sidebar.Group>
                </Sidebar.Content>
            </div>

            <!-- Sticky bottom menu (Settings + Logout) -->
            <div class="shrink-0 border-t border-white/20 pt-2 pb-3 px-2">
                <Sidebar.Menu>
                    <template v-for="item in bottomMenuItems" :key="item.label">
                        <!-- Section separator -->
                        <li v-if="item.separator && (calculatedMenuMode === 'static' || calculatedMenuMode === 'overlay' || calculatedMenuMode === 'drawer' || calculatedMenuMode === 'reveal')"
                            class="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-widest text-white/40 select-none">
                            {{ item.label }}
                        </li>
                        <!-- Direct nav item -->
                        <Sidebar.MenuItem v-else-if="!item.separator">
                            <!-- Static/overlay/drawer/reveal modes -->
                            <template v-if="calculatedMenuMode === 'static' || calculatedMenuMode === 'overlay' || calculatedMenuMode === 'drawer' || calculatedMenuMode === 'reveal'">
                                <Sidebar.MenuButton
                                    v-if="item.action === 'logout'"
                                    @click="handleLogout"
                                    :disabled="isLoggingOut"
                                    :is-first="true"
                                    class="cursor-pointer"
                                >
                                    <i :class="item.icon" class="!leading-none !text-sm" />
                                    <span>{{ isLoggingOut ? t('Logging out...') : item.label }}</span>
                                </Sidebar.MenuButton>
                                <Sidebar.MenuButton
                                    v-else
                                    :href="item.url"
                                    :target="item.target"
                                    :to="item.to"
                                    :is-active="route.path === item.to"
                                    :is-first="true"
                                >
                                    <i :class="item.icon" class="!leading-none !text-sm" />
                                    <span>{{ item.label }}</span>
                                </Sidebar.MenuButton>
                            </template>
                            <!-- Compact / slim / horizontal modes -->
                            <template v-else>
                                <Sidebar.MenuButton
                                    v-if="item.action === 'logout'"
                                    @click="handleLogout"
                                    :disabled="isLoggingOut"
                                    :tooltip-value="(calculatedMenuMode === 'compact' || calculatedMenuMode === 'slim') ? (isLoggingOut ? t('Logging out...') : item.label) : ''"
                                    class="cursor-pointer"
                                >
                                    <i :class="item.icon" class="!leading-none !text-sm" />
                                    <span>{{ isLoggingOut ? t('Logging out...') : item.label }}</span>
                                </Sidebar.MenuButton>
                                <Sidebar.MenuButton
                                    v-else
                                    :href="item.url"
                                    :target="item.target"
                                    :to="item.to"
                                    :is-active="route.path === item.to"
                                    :tooltip-value="(calculatedMenuMode === 'compact' || calculatedMenuMode === 'slim') ? item.label : ''"
                                >
                                    <i :class="item.icon" class="!leading-none !text-sm" />
                                    <span>{{ item.label }}</span>
                                </Sidebar.MenuButton>
                            </template>
                        </Sidebar.MenuItem>
                    </template>
                </Sidebar.Menu>
            </div>

        </div>
    </Sidebar>
</template>

<style scoped>
.sidebar-divider-wrap {
    position: relative;
    width: 100%;
    height: 2px;
    overflow: hidden;
    background: rgba(111, 206, 116, 0.12);
}

.sidebar-divider-line {
    position: absolute;
    top: 0;
    left: -60%;
    width: 60%;
    height: 100%;
    background: linear-gradient(
        90deg,
        transparent 0%,
        #6FCE74 40%,
        #ffffff88 50%,
        #6FCE74 60%,
        transparent 100%
    );
    animation: slide-shine 2.4s ease-in-out infinite;
    border-radius: 9999px;
}

.sidebar-divider-wrap--subsidiary {
    background: rgba(148, 163, 184, 0.14);
}

.sidebar-divider-line.sidebar-divider-line--subsidiary {
    background: linear-gradient(
        90deg,
        transparent 0%,
        #94a3b8 40%,
        #ffffff88 50%,
        #94a3b8 60%,
        transparent 100%
    );
}

@keyframes slide-shine {
    0% {
        left: -60%;
    }
    100% {
        left: 110%;
    }
}
</style>
