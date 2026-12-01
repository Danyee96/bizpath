<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useDirection } from '@/composables/useDirection';

const route = useRoute();
const { isRtl } = useDirection();
const { t, te } = useI18n();

const crumbs = computed(() => route.meta?.breadcrumb ?? []);

function crumbSlug(segment) {
    return String(segment)
        .toLowerCase()
        .replace(/\s+/g, '_')
        .replace(/[^a-z0-9_]/g, '');
}

function breadcrumbLabel(segment) {
    const path = `breadcrumb.${crumbSlug(segment)}`;
    return te(path) ? t(path) : segment;
}
</script>

<template>
    <div :class="['max-h-16 py-4 flex items-center gap-2 border-b']">
        <span><i class="pi pi-home text-surface-400 !leading-none" /></span>
        <template v-for="(item, index) in crumbs" :key="`${index}-${item}`">
            <div
                class="flex items-center gap-2"
                :class="
                    index < crumbs.length - 1
                        ? 'text-surface-400 font-normal'
                        : 'text-surface-950 dark:text-surface-0 font-medium'
                "
            >
                <span class="leading-none">
                    {{ breadcrumbLabel(item) }}
                </span>
                <span v-if="index < crumbs.length - 1">
                    <i
                        :class="[
                            'pi !text-xs !leading-none',
                            isRtl ? 'pi-chevron-left' : 'pi-chevron-right'
                        ]"
                    />
                </span>
            </div>
        </template>
    </div>
</template>
