<script setup>
import { ref, watch, onMounted } from 'vue';
import Avatar from 'primevue/avatar';
import Skeleton from 'primevue/skeleton';
import {
    fetchNotifications,
    markNotificationRead,
    markAllNotificationsRead,
    archiveNotification,
} from '@/service/InAppNotificationService.js';
import { useNotificationsStore } from '@/stores/notifications';

const props = defineProps({
    class: {
        type: String,
        default: ''
    }
});

const options = [
    { name: 'Inbox', value: 'inbox' },
    { name: 'Archived', value: 'archived' },
];
const selectedOption = ref(options[0].value);

const items = ref([]);
const loading = ref(false);
const errorMessage = ref('');
const notificationsStore = useNotificationsStore();

function initials(name) {
    const s = String(name || '').trim();
    if (!s) return '?';
    const parts = s.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return s.slice(0, 2).toUpperCase();
}

/** Left stripe: unread = amber accent (matches design); read = subtle divider; archived = neutral */
function rowAccentClass(item) {
    if (selectedOption.value === 'archived') {
        return 'border-l-4 border-l-transparent';
    }
    if (!item.read_at) {
        return 'border-l-4 border-l-amber-500';
    }
    return 'border-l-4 border-l-surface-200 dark:border-l-surface-700';
}

function rowBgClass(item) {
    if (selectedOption.value === 'archived') {
        return '';
    }
    if (!item.read_at) {
        return 'bg-amber-500/[0.06] dark:bg-amber-500/10';
    }
    return 'bg-transparent';
}

async function load() {
    loading.value = true;
    errorMessage.value = '';
    try {
        const data = await fetchNotifications(selectedOption.value);
        items.value = Array.isArray(data?.items) ? data.items : [];
        notificationsStore.refreshSummary();
    } catch (e) {
        items.value = [];
        errorMessage.value = e?.message || 'Could not load notifications';
    } finally {
        loading.value = false;
    }
}

watch(selectedOption, () => {
    load();
});

onMounted(() => {
    load();
});

async function onMarkAllRead() {
    try {
        await markAllNotificationsRead();
        await load();
        notificationsStore.refreshSummary();
    } catch {
        errorMessage.value = 'Could not mark all as read';
    }
}

async function onRowClick(item) {
    if (!item?.read_at && selectedOption.value !== 'archived') {
        try {
            await markNotificationRead(item.id);
            await load();
            notificationsStore.refreshSummary();
        } catch {
            /* ignore */
        }
    }
}

async function onArchive(item, ev) {
    ev?.stopPropagation?.();
    try {
        await archiveNotification(item.id);
        await load();
        notificationsStore.refreshSummary();
    } catch {
        errorMessage.value = 'Could not archive';
    }
}
</script>

<template>
    <div
        :class="props.class"
        class="rounded-apple-lg bg-surface-0 dark:bg-surface-950 border border-surface-200 dark:border-surface-700 shadow-lg"
    >
        <div class="p-4 pl-6 flex items-center justify-between border-b border-surface-200 dark:border-surface-800">
            <span class="font-medium">{{ $t('Notifications') }}</span>
            <button
                type="button"
                class="px-2 py-1 text-sm rounded-lg border border-surface-200 dark:border-surface-700 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors duration-150 disabled:opacity-50"
                :disabled="loading || selectedOption === 'archived'"
                @click="onMarkAllRead"
            >
                {{ $t('Mark all as read') }}
            </button>
        </div>
        <div class="p-2 space-y-4">
            <SelectButton
                v-model="selectedOption"
                :options="options"
                option-label="name"
                option-value="value"
                pt:root:class="!w-full [&_button]:!flex-1 [&_button]:!text-sm"
            />
            <p v-if="errorMessage" class="px-3 text-sm text-red-600 dark:text-red-400">{{ errorMessage }}</p>

            <template v-if="loading">
                <div v-for="n in 4" :key="'sk-' + n" class="p-3 flex items-start gap-3 rounded-lg">
                    <Skeleton shape="circle" size="2.5rem" />
                    <div class="flex-1 space-y-2">
                        <Skeleton width="70%" height="1rem" />
                        <Skeleton width="100%" height="0.75rem" />
                        <Skeleton width="45%" height="0.65rem" />
                    </div>
                </div>
            </template>

            <template v-else-if="!items.length">
                <p class="px-3 py-8 text-center text-sm text-surface-500">
                    {{ selectedOption === 'archived' ? $t('No archived notifications.') : $t('No notifications yet.') }}
                </p>
            </template>

            <template v-else>
                <div
                    v-for="item in items"
                    :key="item.id"
                    class="p-3 flex items-start gap-3 rounded-lg cursor-pointer hover:bg-surface-100 dark:hover:bg-surface-900 transition-colors duration-150 pl-2"
                    :class="[rowAccentClass(item), rowBgClass(item)]"
                    role="button"
                    tabindex="0"
                    @click="onRowClick(item)"
                    @keydown.enter="onRowClick(item)"
                >
                    <Avatar :label="initials(item.name)" class="!w-10 !h-10 !rounded-md shrink-0" />
                    <div class="flex-1 mt-0.5 min-w-0">
                        <div class="">
                            <div class="flex items-center justify-between gap-2">
                                <span class="flex items-center gap-2 min-w-0 font-semibold truncate text-sm">
                                    <span
                                        v-if="!item.read_at && selectedOption !== 'archived'"
                                        class="h-2 w-2 shrink-0 rounded-full bg-amber-500 shadow-[0_0_0_3px_rgba(245,158,11,0.25)]"
                                        aria-hidden="true"
                                    />
                                    <span class="truncate">{{ item.title }}</span>
                                </span>
                                <span class="text-sm text-surface-500 shrink-0">{{ item.time }}</span>
                            </div>
                            <p class="mt-0.5 text-xs text-surface-500 truncate">{{ item.name }}</p>
                            <p class="mt-1 line-clamp-3 text-sm text-surface-600 dark:text-surface-400">
                                {{ item.message || item.desc || '' }}
                            </p>
                        </div>
                        <div v-if="selectedOption !== 'archived'" class="mt-2 flex justify-end">
                            <button
                                type="button"
                                class="text-xs font-medium text-surface-500 hover:text-surface-700 dark:hover:text-surface-300 px-2 py-1 rounded-md border border-transparent hover:border-surface-300 dark:hover:border-surface-600"
                                @click="onArchive(item, $event)"
                            >
                                {{ $t('Archive') }}
                            </button>
                        </div>
                    </div>
                </div>
            </template>
        </div>
    </div>
</template>
