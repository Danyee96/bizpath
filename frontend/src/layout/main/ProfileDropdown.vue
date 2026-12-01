<script setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import { useAuthStore } from '@/stores/auth';
import { goToSite } from '@/site/siteUrl';

const props = defineProps({
    class: { type: String, default: '' },
});

const router = useRouter();
const { t } = useI18n();
const auth = useAuthStore();
const { userFullName } = storeToRefs(auth);

const isLoggingOut = ref(false);

const displayName = computed(() => {
    const n = userFullName.value?.trim();
    if (n) return n;
    const u = auth.user;
    if (u?.first_name || u?.last_name) {
        return `${u.first_name || ''} ${u.last_name || ''}`.trim();
    }
    return u?.email || '';
});

const btnClass =
    'w-full px-3 py-2 rounded-lg flex items-center gap-2 rtl:flex-row-reverse font-medium text-surface-500 hover:text-surface-950 dark:hover:text-surface-0 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors duration-150';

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
    <div
        :class="props.class"
        class="p-2 rounded-apple-lg bg-surface-0 dark:bg-surface-950 border border-surface-200 dark:border-surface-700 shadow-lg min-w-[200px]"
    >
        <div class="px-3 py-2 mb-1">
            <p class="text-sm font-semibold text-surface-900 dark:text-surface-0 truncate">
                {{ displayName }}
            </p>
            <p v-if="auth.user?.email" class="text-xs text-surface-500 truncate mt-0.5">
                {{ auth.user.email }}
            </p>
        </div>

        <div class="my-1 border-t border-surface-200 dark:border-surface-700" />

        <button
            type="button"
            :class="btnClass + ' text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20'"
            :disabled="isLoggingOut"
            @click="handleLogout"
        >
            <i :class="isLoggingOut ? 'pi pi-spin pi-spinner' : 'pi pi-sign-out'" class="text-sm" />
            <span>{{ isLoggingOut ? t('Logging out...') : t('Logout') }}</span>
        </button>
    </div>
</template>
