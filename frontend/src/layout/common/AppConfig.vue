<script setup>
import { useLayout } from '@/layout/common/composables/layout';
import { useDirection } from '@/composables/useDirection';
import { useLanguageStore } from '@/stores/language';
import { $t, updatePreset, updateSurfacePalette } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import Nora from '@primeuix/themes/nora';
import { computed, ref, watch, onMounted } from 'vue';

const { layoutConfig, isDarkTheme } = useLayout();
const { isRtl } = useDirection();
const languageStore = useLanguageStore();

defineProps({
    location: {
        type: String,
        default: 'app'
    },
    simple: {
        type: Boolean,
        default: false
    }
});

const presets = {
    Aura,
    Lara,
    Nora
};
const presetOptions = ref(Object.keys(presets));
const preset = ref(layoutConfig.preset);
const themeOptions = ref([
    { name: 'Light', value: false },
    { name: 'Dark', value: true }
]);
const languageOptions = ref([
    { name: 'English', value: 'en', flag: 'EN' },
    { name: 'العربية', value: 'ar', flag: 'AR' }
]);
const darkTheme = ref(layoutConfig.darkTheme);
const selectedLanguage = ref(languageStore.currentLanguage);
const menuMode = ref(layoutConfig.menuMode);
const menuTheme = computed(() => layoutConfig.menuTheme);

const primaryColors = ref([
    // { name: 'noir', palette: {} },
    // { name: 'emerald', palette: { 50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 300: '#6ee7b7', 400: '#34d399', 500: '#10b981', 600: '#059669', 700: '#047857', 800: '#065f46', 900: '#064e3b', 950: '#022c22' } },
    // { name: 'green', palette: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d', 950: '#052e16' } },
    // { name: 'lime', palette: { 50: '#f7fee7', 100: '#ecfccb', 200: '#d9f99d', 300: '#bef264', 400: '#a3e635', 500: '#84cc16', 600: '#65a30d', 700: '#4d7c0f', 800: '#3f6212', 900: '#365314', 950: '#1a2e05' } },
    // { name: 'orange', palette: { 50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12', 950: '#431407' } },
    // { name: 'amber', palette: { 50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', 700: '#b45309', 800: '#92400e', 900: '#78350f', 950: '#451a03' } },
    // { name: 'yellow', palette: { 50: '#fefce8', 100: '#fef9c3', 200: '#fef08a', 300: '#fde047', 400: '#facc15', 500: '#eab308', 600: '#ca8a04', 700: '#a16207', 800: '#854d0e', 900: '#713f12', 950: '#422006' } },
    // { name: 'teal', palette: { 50: '#f0fdfa', 100: '#ccfbf1', 200: '#99f6e4', 300: '#5eead4', 400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488', 700: '#0f766e', 800: '#115e59', 900: '#134e4a', 950: '#042f2e' } },
    // { name: 'cyan', palette: { 50: '#ecfeff', 100: '#cffafe', 200: '#a5f3fc', 300: '#67e8f9', 400: '#22d3ee', 500: '#06b6d4', 600: '#0891b2', 700: '#0e7490', 800: '#155e75', 900: '#164e63', 950: '#083344' } },
    // { name: 'sky', palette: { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1', 800: '#075985', 900: '#0c4a6e', 950: '#082f49' } },
    // { name: 'blue', palette: { 50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a', 950: '#172554' } },
    // { name: 'indigo', palette: { 50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2fe', 300: '#a5b4fc', 400: '#818cf8', 500: '#6366f1', 600: '#4f46e5', 700: '#4338ca', 800: '#3730a3', 900: '#312e81', 950: '#1e1b4b' } },
    // { name: 'violet', palette: { 50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9', 800: '#5b21b6', 900: '#4c1d95', 950: '#2e1065' } },
    // { name: 'purple', palette: { 50: '#faf5ff', 100: '#f3e8ff', 200: '#e9d5ff', 300: '#d8b4fe', 400: '#c084fc', 500: '#a855f7', 600: '#9333ea', 700: '#7e22ce', 800: '#6b21a8', 900: '#581c87', 950: '#3b0764' } },
    // { name: 'fuchsia', palette: { 50: '#fdf4ff', 100: '#fae8ff', 200: '#f5d0fe', 300: '#f0abfc', 400: '#e879f9', 500: '#d946ef', 600: '#c026d3', 700: '#a21caf', 800: '#86198f', 900: '#701a75', 950: '#4a044e' } },
    // { name: 'pink', palette: { 50: '#fdf2f8', 100: '#fce7f3', 200: '#fbcfe8', 300: '#f9a8d4', 400: '#f472b6', 500: '#ec4899', 600: '#db2777', 700: '#be185d', 800: '#9d174d', 900: '#831843', 950: '#500724' } },
    // { name: 'rose', palette: { 50: '#fff1f2', 100: '#ffe4e6', 200: '#fecdd3', 300: '#fda4af', 400: '#fb7185', 500: '#f43f5e', 600: '#e11d48', 700: '#be123c', 800: '#9f1239', 900: '#881337', 950: '#4c0519' } },
    { name: 'bizpath-green', palette: { 10: '#6FCE74', 50: '#eefbea', 100: '#d6f4d0', 200: '#b3e8b0', 300: '#8fdb8f', 400: '#6FCE74', 500: '#3fae70', 600: '#2c8f6a', 700: '#1f6b5c', 800: '#1a4f4f', 900: '#123C3F', 950: '#0a2325' } },
    // { name: 'brand-blue', palette: { 50: '#f0f4ff', 100: '#dde6ff', 200: '#c2d4ff', 300: '#9cbfff', 400: '#6ba2ff', 500: '#3b82ff', 600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a', 950: '#172554' } },
    // { name: 'brand-purple', palette: { 50: '#faf5ff', 100: '#f3e8ff', 200: '#e9d5ff', 300: '#d8b4fe', 400: '#c084fc', 500: '#a855f7', 600: '#9333ea', 700: '#7e22ce', 800: '#6b21a8', 900: '#581c87', 950: '#3b0764' } },
]);

const surfaces = ref([
    {
        name: 'slate',
        palette: { 0: '#ffffff', 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a', 950: '#020617' }
    },
    {
        name: 'gray',
        palette: { 0: '#ffffff', 50: '#f9fafb', 100: '#f3f4f6', 200: '#e5e7eb', 300: '#d1d5db', 400: '#9ca3af', 500: '#6b7280', 600: '#4b5563', 700: '#374151', 800: '#1f2937', 900: '#111827', 950: '#030712' }
    },
    {
        name: 'zinc',
        palette: { 0: '#ffffff', 50: '#fafafa', 100: '#f4f4f5', 200: '#e4e4e7', 300: '#d4d4d8', 400: '#a1a1aa', 500: '#71717a', 600: '#52525b', 700: '#3f3f46', 800: '#27272a', 900: '#18181b', 950: '#09090b' }
    },
    {
        name: 'neutral',
        palette: { 0: '#ffffff', 50: '#fafafa', 100: '#f5f5f5', 200: '#e5e5e5', 300: '#d4d4d4', 400: '#a3a3a3', 500: '#737373', 600: '#525252', 700: '#404040', 800: '#262626', 900: '#171717', 950: '#0a0a0a' }
    },
    {
        name: 'stone',
        palette: { 0: '#ffffff', 50: '#fafaf9', 100: '#f5f5f4', 200: '#e7e5e4', 300: '#d6d3d1', 400: '#a8a29e', 500: '#78716c', 600: '#57534e', 700: '#44403c', 800: '#292524', 900: '#1c1917', 950: '#0c0a09' }
    },
    {
        name: 'soho',
        palette: { 0: '#ffffff', 50: '#f4f4f4', 100: '#e8e9e9', 200: '#d2d2d4', 300: '#bbbcbe', 400: '#a5a5a9', 500: '#8e8f93', 600: '#77787d', 700: '#616268', 800: '#4a4b52', 900: '#34343d', 950: '#1d1e27' }
    },
    {
        name: 'viva',
        palette: { 0: '#ffffff', 50: '#f3f3f3', 100: '#e7e7e8', 200: '#cfd0d0', 300: '#b7b8b9', 400: '#9fa1a1', 500: '#87898a', 600: '#6e7173', 700: '#565a5b', 800: '#3e4244', 900: '#262b2c', 950: '#0e1315' }
    },
    {
        name: 'ocean',
        palette: { 0: '#ffffff', 50: '#fbfcfc', 100: '#F7F9F8', 200: '#EFF3F2', 300: '#DADEDD', 400: '#B1B7B6', 500: '#828787', 600: '#5F7274', 700: '#415B61', 800: '#29444E', 900: '#183240', 950: '#0c1920' }
    }
]);

function executeDarkModeToggle() {
    layoutConfig.darkTheme = !layoutConfig.darkTheme;
    // Document class toggle is now handled by the layout composable watcher
}

function handleLanguageChange() {
    languageStore.setLanguage(selectedLanguage.value);
}

function handleToggleDarkMode() {
    if (!document.startViewTransition) {
        executeDarkModeToggle();

        return;
    }

    document.startViewTransition(() => {
        executeDarkModeToggle();
    });
}

function updateColors(type, color) {
    if (type === 'primary') {
        layoutConfig.primary = color.name;
    } else if (type === 'surface') {
        layoutConfig.surface = color.name;
    }

    applyTheme(type, color);
}

function applyTheme(type, color) {
    if (type === 'primary') {
        updatePreset(getPresetExt());

        if (color.name === 'noir') document.documentElement.classList.add('p-noir');
        else document.documentElement.classList.remove('p-noir');
    } else if (type === 'surface') {
        updateSurfacePalette(color.palette);
    }
}

function onPresetChange() {
    layoutConfig.preset = preset.value;
    const presetValue = presets[preset.value];
    const surfacePalette = surfaces.value.find((s) => s.name === layoutConfig.surface)?.palette;

    $t().preset(presetValue).preset(getPresetExt()).surfacePalette(surfacePalette).use({ useDefaultOptions: true });
}

const handleSetMenuMode = (mode) => {
    layoutConfig.menuMode = mode;

    if (mode === 'static') {
        layoutConfig.menuState = 'expanded';
    }
};

function getPresetExt() {
    const color = primaryColors.value.find((c) => c.name === layoutConfig.primary);

    if (color.name === 'noir') {
        return {
            semantic: {
                primary: {
                    50: '{surface.50}',
                    100: '{surface.100}',
                    200: '{surface.200}',
                    300: '{surface.300}',
                    400: '{surface.400}',
                    500: '{surface.500}',
                    600: '{surface.600}',
                    700: '{surface.700}',
                    800: '{surface.800}',
                    900: '{surface.900}',
                    950: '{surface.950}'
                },
                colorScheme: {
                    light: {
                        primary: {
                            color: '{primary.950}',
                            contrastColor: '#ffffff',
                            hoverColor: '{primary.800}',
                            activeColor: '{primary.700}'
                        },
                        highlight: {
                            background: '{primary.950}',
                            focusBackground: '{primary.700}',
                            color: '#ffffff',
                            focusColor: '#ffffff'
                        }
                    },
                    dark: {
                        primary: {
                            color: '{primary.50}',
                            contrastColor: '{primary.950}',
                            hoverColor: '{primary.200}',
                            activeColor: '{primary.300}'
                        },
                        highlight: {
                            background: '{primary.50}',
                            focusBackground: '{primary.300}',
                            color: '{primary.950}',
                            focusColor: '{primary.950}'
                        }
                    }
                }
            }
        };
    } else {
        return {
            semantic: {
                primary: color.palette,
                colorScheme: {
                    light: {
                        primary: {
                            color: '{primary.500}',
                            contrastColor: '#ffffff',
                            hoverColor: '{primary.600}',
                            activeColor: '{primary.700}'
                        },
                        highlight: {
                            background: '{primary.50}',
                            focusBackground: '{primary.100}',
                            color: '{primary.700}',
                            focusColor: '{primary.800}'
                        }
                    },
                    dark: {
                        primary: {
                            color: '{primary.400}',
                            contrastColor: '{surface.900}',
                            hoverColor: '{primary.300}',
                            activeColor: '{primary.200}'
                        },
                        highlight: {
                            background: 'color-mix(in srgb, {primary.400}, transparent 84%)',
                            focusBackground: 'color-mix(in srgb, {primary.400}, transparent 76%)',
                            color: 'rgba(255,255,255,.87)',
                            focusColor: 'rgba(255,255,255,.87)'
                        }
                    }
                }
            }
        };
    }
}

watch(isDarkTheme, (newValue) => {
    if (newValue && menuTheme.value === 'light') {
        layoutConfig.menuTheme = 'dark';
    }
});

// Initialize the theme with the default primary color on component mount
onMounted(() => {
    const defaultPrimaryColor = primaryColors.value.find((c) => c.name === layoutConfig.primary);
    if (defaultPrimaryColor) {
        applyTheme('primary', defaultPrimaryColor);
    }
});
</script>

<template>
    <Drawer
        v-model:visible="layoutConfig.configSidebarVisible"
        :position="isRtl ? 'left' : 'right'"
        header="Settings"
        class="layout-config-sidebar w-80"
        :pt="{
            pcCloseButton: { root: isRtl ? 'mr-auto' : 'ml-auto' }
        }"
    >
        <div class="flex flex-col gap-6">
            <div>
                <span class="text-lg text-muted-color font-semibold">Primary</span>
                <div class="pt-2 flex gap-2 flex-wrap">
                    <button
                        v-for="primaryColor of primaryColors"
                        :key="primaryColor.name"
                        type="button"
                        @click="updateColors('primary', primaryColor)"
                        class="w-6 h-6 cursor-pointer border border-surface hover:shadow-lg rounded duration-150 flex items-center justify-center"
                        :style="{ backgroundColor: `${primaryColor.name === 'noir' ? 'var(--text-color)' : primaryColor.palette['500']}` }"
                    >
                        <i v-if="primaryColor.name === layoutConfig.primary" class="pi pi-check text-white" />
                    </button>
                </div>
            </div>

            <!-- <div>
                <span class="text-lg text-muted-color font-semibold">Surface</span>
                <div class="pt-2 flex gap-2 flex-wrap">
                    <button
                        v-for="surface of surfaces"
                        :key="surface.name"
                        type="button"
                        @click="updateColors('surface', surface)"
                        class="w-6 h-6 cursor-pointer hover:shadow-lg rounded duration-150 flex items-center justify-center"
                        :style="{ backgroundColor: `${surface.palette['500']}` }"
                    >
                        <i v-if="layoutConfig.surface ? layoutConfig.surface === surface.name : isDarkTheme ? surface.name === 'zinc' : surface.name === 'slate'" class="pi pi-check text-white" />
                    </button>
                </div>
            </div> -->

            <div>
                <div class="flex flex-col gap-2">
                    <span class="text-lg text-muted-color font-semibold">Presets</span>
                    <SelectButton v-model="preset" @change="onPresetChange" :options="presetOptions" :allowEmpty="false" />
                </div>
            </div>

            <div>
                <div class="flex flex-col gap-2">
                    <span class="text-lg text-muted-color font-semibold">Color Scheme</span>
                    <SelectButton v-model="darkTheme" @change="handleToggleDarkMode" :options="themeOptions" optionLabel="name" optionValue="value" :allowEmpty="false" />
                </div>
            </div>

            <div>
                <div class="flex flex-col gap-2">
                    <span class="text-lg text-muted-color font-semibold">Language</span>
                    <SelectButton v-model="selectedLanguage" @change="handleLanguageChange" :options="languageOptions" optionLabel="flag" optionValue="value" :allowEmpty="false" />
                </div>
            </div>

            <div v-if="!simple && location === 'app'">
                <div class="flex flex-col gap-2">
                    <span class="text-lg text-muted-color font-semibold">Menu Type</span>
                    <div class="flex flex-wrap flex-col gap-3">
                        <div class="flex">
                            <div class="flex items-center gap-2 w-6/12">
                                <RadioButton name="menuMode" value="static" v-model="menuMode" @update:modelValue="handleSetMenuMode" inputId="static" />
                                <label for="static">Static</label>
                            </div>

                            <div class="flex items-center gap-2 w-6/12">
                                <RadioButton name="menuMode" value="overlay" v-model="menuMode" @update:modelValue="handleSetMenuMode" inputId="overlay" />
                                <label for="overlay">Overlay</label>
                            </div>
                        </div>
                        <div class="flex">
                            <div class="flex items-center gap-2 w-6/12">
                                <RadioButton name="menuMode" value="slim" v-model="menuMode" @update:modelValue="handleSetMenuMode" inputId="slim" />
                                <label for="slim">Slim</label>
                            </div>
                            <div class="flex items-center gap-2 w-6/12">
                                <RadioButton name="menuMode" value="compact" v-model="menuMode" @update:modelValue="handleSetMenuMode" inputId="compact" />
                                <label for="compact">Compact</label>
                            </div>
                        </div>
                        <div class="flex">
                            <div class="flex items-center gap-2 w-6/12">
                                <RadioButton name="menuMode" value="reveal" v-model="menuMode" @update:modelValue="handleSetMenuMode" inputId="reveal" />
                                <label for="reveal">Reveal</label>
                            </div>
                            <div class="flex items-center gap-2 w-6/12">
                                <RadioButton name="menuMode" value="drawer" v-model="menuMode" @update:modelValue="handleSetMenuMode" inputId="drawer" />
                                <label for="drawer">Drawer</label>
                            </div>
                        </div>
                        <div class="flex">
                            <div class="flex items-center gap-2 w-6/12">
                                <RadioButton name="menuMode" value="horizontal" v-model="menuMode" @update:modelValue="handleSetMenuMode" inputId="horizontal" />
                                <label for="horizontal">Horizontal</label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </Drawer>
</template>

<style>
/* Standardized Theme Color Variables */
:root {
    /* Light Theme Variables */
    --theme-card-bg: #ffffff;
    --theme-card-border: #e5e7eb;
    --theme-card-shadow: rgba(0, 0, 0, 0.1);
    --theme-card-shadow-hover: rgba(0, 0, 0, 0.15);
    
    --theme-text-primary: #111827;
    --theme-text-secondary: #6b7280;
    --theme-text-muted: #9ca3af;
    --theme-text-accent: var(--p-primary-600);
    
    --theme-bg-primary: #f9fafb;
    --theme-bg-secondary: #f3f4f6;
    --theme-bg-accent: #fafafa;
    --theme-bg-hover: rgba(26, 79, 79, 0.08);

    --footer-border: var(--theme-border-medium);

    /* Home calendar widget */
    --theme-calendar-day-bg: #ffffff;
    --theme-calendar-day-hover-bg: #f3f4f6;
    --theme-calendar-other-month-bg: #f3f4f6;
    --theme-calendar-other-month-hover-bg: #e8eaf0;
    --theme-calendar-today-shadow: rgba(111, 206, 116, 0.35);
    --theme-calendar-today-shadow-hover: rgba(111, 206, 116, 0.5);
    --theme-calendar-selected-bg: var(--p-primary-600);
    --theme-calendar-selected-shadow: rgba(63, 174, 112, 0.4);

    --theme-border-light: #f3f4f6;
    --theme-border-medium: #e5e7eb;
    --theme-border-strong: #d1d5db;
    
    --theme-success: #10b981;
    --theme-success-bg: #ecfdf5;
    --theme-warning: #f59e0b;
    --theme-warning-bg: #fffbeb;
    --theme-error: #ef4444;
    --theme-error-bg: #fef2f2;
    
    /* Welcome Card Colors */
    --theme-welcome-bg: linear-gradient(135deg, #123C3F 0%, #1a4f4f 100%);
    --theme-welcome-text: #ffffff;
    --theme-welcome-accent: #6FCE74;
    
    /* Summary Stats Colors */
    --theme-stat-card-1: linear-gradient(135deg, #123C3F 0%, #1a4f4f 100%);
    --theme-stat-card-2: linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%);
    --theme-stat-card-3: linear-gradient(135deg, #1f6b5c 0%, #2c8f6a 100%);
    --theme-stat-card-4: linear-gradient(135deg, #2c8f6a 0%, #8fdb8f 100%);
    --theme-stat-text: #ffffff;
    --theme-stat-card-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    --theme-stat-card-shadow-hover: 0 6px 20px rgba(0, 0, 0, 0.15);
    --theme-stat-card-icon-filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
    --theme-stat-card-title-opacity: 0.9;
    --theme-stat-card-desc-opacity: 0.8;
    
    /* Dashboard Specific Colors */
    --theme-skeleton-bg: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    --theme-transition: all 0.3s ease;
    
    /* Component Styling Variables */
    --theme-stat-icon-bg: rgba(255, 255, 255, 0.25);
    --theme-stat-icon-border: rgba(255, 255, 255, 0.2);
    --theme-button-border: rgba(255, 255, 255, 0.2);
    --theme-button-shadow: 0 2px 8px rgba(26, 79, 79, 0.2);
    --theme-button-shadow-hover: 0 4px 12px rgba(26, 79, 79, 0.35);
    --theme-button-secondary-text: var(--p-primary-700);
    --theme-button-text-color: var(--p-primary-700);
    --theme-button-text-hover-bg: rgba(26, 79, 79, 0.08);
    --theme-button-disabled-bg: #e5e7eb;
    --theme-button-disabled-border: #d1d5db;
    --theme-button-disabled-text: #9ca3af;
    
    /* Status Badge Colors */
    --theme-status-overdue-bg: #fef2f2;
    --theme-status-overdue-text: #dc2626;
    --theme-status-overdue-border: #fecaca;
    --theme-status-due-soon-bg: #fffbeb;
    --theme-status-due-soon-text: #d97706;
    --theme-status-due-soon-border: #fed7aa;
    
    /* Activity Indicator Colors */
    --theme-activity-high-priority: #ef4444;
    --theme-activity-notification: #f59e0b;
    --theme-activity-news: #10b981;
    
    /* Action Button Colors */
    --theme-action-update-bg: #ef4444;
    --theme-action-update-hover: #dc2626;
    --theme-action-schedule-bg: #10b981;
    --theme-action-schedule-hover: #059669;
    
    /* High Contrast Colors */
    --theme-high-contrast-border: #374151;
    --theme-high-contrast-active: #ffffff;
}

/* Dark Theme Variables — Portal Brand Identity */
.app-dark {
    /* ── Surfaces (deep navy-green) ── */
    --theme-card-bg:          #163f3f;   /* MODERN-dark card  */
    --theme-card-border:      rgba(111, 206, 116, 0.18);
    --theme-card-shadow:      0 4px 24px rgba(0, 0, 0, 0.5);
    --theme-card-shadow-hover:0 8px 32px rgba(111, 206, 116, 0.25);

    /* ── Text ── */
    --theme-text-primary:     #eefbea;
    --theme-text-secondary:   #8fdb8f;
    --theme-text-muted:       #6fae8f;
    --theme-text-accent:      #6FCE74;

    /* ── Backgrounds (exact logo colors) ── */
    --theme-bg-primary:       #123C3F;   /* extra-dark-green */
    --theme-bg-secondary:     #0e2f31;   /* slightly deeper shade for depth */
    --theme-bg-accent:        #163f3f;   /* MODERN-dark       */
    --theme-bg-hover:         rgba(111, 206, 116, 0.16);

    --footer-border:          rgba(111, 206, 116, 0.22);

    --theme-calendar-day-bg: rgba(22, 24, 68, 0.92);
    --theme-calendar-day-hover-bg: rgba(111, 206, 116, 0.2);
    --theme-calendar-other-month-bg: rgba(12, 14, 38, 0.72);
    --theme-calendar-other-month-hover-bg: rgba(111, 206, 116, 0.12);
    --theme-calendar-today-shadow: rgba(111, 206, 116, 0.5);
    --theme-calendar-today-shadow-hover: rgba(111, 206, 116, 0.65);
    --theme-calendar-selected-bg: var(--p-primary-600);
    --theme-calendar-selected-shadow: rgba(111, 206, 116, 0.45);

    /* ── Borders ── */
    --theme-border-light:     rgba(111, 206, 116, 0.12);
    --theme-border-medium:    rgba(111, 206, 116, 0.22);
    --theme-border-strong:    rgba(111, 206, 116, 0.40);

    /* ── Status ── */
    --theme-success:          #4ade80;
    --theme-success-bg:       rgba(74, 222, 128, 0.1);
    --theme-warning:          #fbbf24;
    --theme-warning-bg:       rgba(251, 191, 36, 0.1);
    --theme-error:            #f87171;
    --theme-error-bg:         rgba(248, 113, 113, 0.1);

    /* ── Welcome Card — FLIXIBLE → MODERN gradient ── */
    --theme-welcome-bg:       linear-gradient(135deg, #123C3F 0%, #1a4f4f 60%, #6FCE74 100%);
    --theme-welcome-text:     #ffffff;
    --theme-welcome-accent:   #6FCE74;

    /* ── Stat Cards — brand gradient variants ── */
    --theme-stat-card-1: linear-gradient(135deg, #123C3F 0%,   #1a4f4f 100%);
    --theme-stat-card-2: linear-gradient(135deg, #163f3f 0%,   #2c8f6a 100%);
    --theme-stat-card-3: linear-gradient(135deg, #1f6b5c 0%,   #6FCE74 100%);
    --theme-stat-card-4: linear-gradient(135deg, #1a4f4f 0%,   #8fdb8f 100%);
    --theme-stat-text:   #ffffff;
    --theme-stat-card-shadow:       0 4px 20px rgba(0, 0, 0, 0.5);
    --theme-stat-card-shadow-hover: 0 8px 32px rgba(111, 206, 116, 0.3);
    --theme-stat-card-icon-filter:  drop-shadow(0 2px 6px rgba(111, 206, 116, 0.4));
    --theme-stat-card-title-opacity: 0.9;
    --theme-stat-card-desc-opacity:  0.75;

    /* ── Dashboard ── */
    --theme-skeleton-bg: linear-gradient(90deg, #163f3f 25%, #1f6b5c 50%, #163f3f 75%);
    --theme-transition: all 0.3s ease;

    /* ── Buttons ── */
    --theme-stat-icon-bg:           rgba(111, 206, 116, 0.15);
    --theme-stat-icon-border:       rgba(111, 206, 116, 0.25);
    --theme-button-border:          rgba(111, 206, 116, 0.3);
    --theme-button-shadow:          0 2px 12px rgba(111, 206, 116, 0.25);
    --theme-button-shadow-hover:    0 4px 20px rgba(111, 206, 116, 0.45);
    --theme-button-secondary-text:  #6FCE74;
    --theme-button-text-color:      #6FCE74;
    --theme-button-text-hover-bg:   rgba(111, 206, 116, 0.12);
    --theme-button-disabled-bg:     #1f6b5c;
    --theme-button-disabled-border: #1a4f4f;
    --theme-button-disabled-text:   #3fae70;

    /* ── Status Badges ── */
    --theme-status-overdue-bg:      rgba(248, 113, 113, 0.12);
    --theme-status-overdue-text:    #fca5a5;
    --theme-status-overdue-border:  rgba(248, 113, 113, 0.25);
    --theme-status-due-soon-bg:     rgba(251, 191, 36, 0.12);
    --theme-status-due-soon-text:   #fde68a;
    --theme-status-due-soon-border: rgba(251, 191, 36, 0.25);

    /* ── Activity indicators ── */
    --theme-activity-high-priority: #f87171;
    --theme-activity-notification:  #fbbf24;
    --theme-activity-news:          #4ade80;

    /* ── Action Buttons ── */
    --theme-action-update-bg:    #f87171;
    --theme-action-update-hover: #ef4444;
    --theme-action-schedule-bg:    #6FCE74;
    --theme-action-schedule-hover: #3fae70;

    /* ── High Contrast ── */
    --theme-high-contrast-border: rgba(111, 206, 116, 0.5);
    --theme-high-contrast-active: #ffffff;

    /* ── Stat card accent borders ── */
    --theme-stat-border-1: rgba(111, 206, 116, 0.3);
    --theme-stat-border-2: rgba(111, 206, 116, 0.25);
    --theme-stat-border-3: rgba(119, 123, 202, 0.3);
    --theme-stat-border-4: rgba(26, 79, 79, 0.4);
}

/* Enhanced Transitions for Smooth Theme Switching */
*,
*::before,
*::after {
    transition: 
        background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
        border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
        color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
        box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1),
        opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Specific button transition overrides */
.btn,
.landing-cta-primary,
.landing-cta-secondary,
.landing-button-primary,
.landing-button-secondary {
    transition: var(--btn-transition);
}

/* Prevent transitions on page load */
.preload * {
    transition: none !important;
}

/* Component Styling Standards */

/* Router Link Active State */
.router-link-exact-active {
    background: var(--p-primary-600);
    color: #ffffff !important;
    /* padding: 0.5rem 1rem; */
    border-radius: 9999px;
    font-weight: 500;
    transition: all 0.3s ease;
    border: 1px solid transparent;
    line-height: 1.5;
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    gap: 0.75rem;
    text-decoration: none;
    cursor: pointer;
    box-shadow: var(--theme-button-shadow);
}

/* Ensure all child elements also have white color */
.router-link-exact-active *,
.router-link-exact-active i,
.router-link-exact-active span {
    color: #ffffff !important;
}

.bg-surface-200\/75 {
    background-color: var(--p-primary-10) !important;
}

/* Avatar Styling */
.p-avatar {
    background: var(--p-primary-600) !important;
    color: #fff !important;
}

/* Stat Icon Container */
.stat-icon-container {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.3s ease;
    background: var(--theme-stat-icon-bg);
    backdrop-filter: blur(10px);
    border: 1px solid var(--theme-stat-icon-border);
}

/* PrimeVue Button Styling */
:deep(.p-button),
:deep(.p-button-primary),
:deep(.p-button-success),
:deep(.p-button-info),
:deep(.p-button-warning),
:deep(.p-button-help),
:deep(.p-button-danger) {
    background: var(--p-primary-600) !important;
    border: 1px solid var(--theme-button-border) !important;
    color: #ffffff !important;
    transition: var(--theme-transition) !important;
    box-shadow: var(--theme-button-shadow) !important;
}

:deep(.p-button:hover),
:deep(.p-button-primary:hover),
:deep(.p-button-success:hover),
:deep(.p-button-info:hover),
:deep(.p-button-warning:hover),
:deep(.p-button-help:hover),
:deep(.p-button-danger:hover) {
    background: var(--p-primary-700) !important;
    transform: translateY(-1px) !important;
    box-shadow: var(--theme-button-shadow-hover) !important;
}

/* Secondary and outlined buttons */
:deep(.p-button-secondary),
:deep(.p-button-outlined) {
    background: transparent !important;
    border: 1px solid var(--p-primary-600) !important;
    color: var(--theme-button-secondary-text) !important;
    transition: var(--theme-transition) !important;
}

:deep(.p-button-secondary:hover),
:deep(.p-button-outlined:hover) {
    background: var(--p-primary-600) !important;
    color: #ffffff !important;
    transform: translateY(-1px) !important;
    box-shadow: var(--theme-button-shadow) !important;
}

/* Text buttons */
:deep(.p-button-text) {
    background: transparent !important;
    border: none !important;
    color: var(--theme-button-text-color) !important;
    transition: var(--theme-transition) !important;
}

:deep(.p-button-text:hover) {
    background: var(--theme-button-text-hover-bg) !important;
    transform: translateY(-1px) !important;
}

/* Link buttons */
:deep(.p-button-link) {
    background: transparent !important;
    border: none !important;
    color: var(--theme-button-text-color) !important;
    text-decoration: underline !important;
    transition: var(--theme-transition) !important;
}

:deep(.p-button-link:hover) {
    color: var(--p-primary-700) !important;
    transform: translateY(-1px) !important;
}

/* Disabled state */
:deep(.p-button:disabled),
:deep(.p-button-primary:disabled),
:deep(.p-button-secondary:disabled),
:deep(.p-button-outlined:disabled),
:deep(.p-button-text:disabled),
:deep(.p-button-link:disabled) {
    background: var(--theme-button-disabled-bg) !important;
    border-color: var(--theme-button-disabled-border) !important;
    color: var(--theme-button-disabled-text) !important;
    cursor: not-allowed !important;
    transform: none !important;
    box-shadow: none !important;
}

/* Scrollbar theming */
::-webkit-scrollbar {
    width: 6px;
}

::-webkit-scrollbar-track {
    background: var(--theme-bg-secondary);
}

::-webkit-scrollbar-thumb {
    background: var(--theme-border-strong);
    border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
    background: var(--theme-text-muted);
}

/* Landing Page Button Styles */
.landing-button-primary {
    background: var(--p-primary-600);
    color: #ffffff;
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    font-weight: 500;
    transition: all 0.3s ease;
    border: 1px solid transparent;
    line-height: 1.5;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    cursor: pointer;
    box-shadow: var(--theme-button-shadow);
}

.landing-button-primary:hover {
    background: var(--p-primary-700);
    transform: translateY(-1px);
    box-shadow: var(--theme-button-shadow-hover);
}

.landing-button-secondary {
    background: var(--theme-card-bg);
    color: var(--theme-text-primary);
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    font-weight: 500;
    transition: all 0.3s ease;
    border: 1px solid var(--theme-border-medium);
    line-height: 1.5;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    cursor: pointer;
    box-shadow: var(--theme-card-shadow);
}

.landing-button-secondary:hover {
    background: var(--theme-bg-secondary);
    border-color: var(--theme-border-strong);
    transform: translateY(-1px);
    box-shadow: var(--theme-card-shadow-hover);
}

/* Landing Card Styling */
.landing-feature-card {
    background: var(--theme-card-bg);
    border: 1px solid var(--theme-card-border);
    border-radius: 1.5rem;
    padding: 1.5rem;
    box-shadow: var(--theme-card-shadow);
    transition: all 0.3s ease;
}

.landing-feature-card:hover {
    transform: translateY(-2px);
    box-shadow: var(--theme-card-shadow-hover);
    border-color: var(--p-primary-200);
}

/* Landing Container */
.landing-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
}

@media (min-width: 768px) {
    .landing-container {
        padding: 0 2rem;
    }
}

/* ==============================================
   LANDING PAGE BRANDING & STANDARDIZED STYLING
   ============================================== */

/* Portal Brand Colors (extra-dark-green / light-green) */
:root {
    --brand-flixible:      #123C3F;   /* extra-dark-green         */
    --brand-modern:        #1a4f4f;   /* deep teal-green          */
    --brand-modern-blue:   #6FCE74;   /* light-green              */
    --brand-navy:          #0a2325;   /* deepest green            */

    --brand-primary-50:  #eefbea;
    --brand-primary-100: #d6f4d0;
    --brand-primary-200: #b3e8b0;
    --brand-primary-300: #8fdb8f;
    --brand-primary-400: #6FCE74;   /* light-green */
    --brand-primary-500: #3fae70;
    --brand-primary-600: #2c8f6a;
    --brand-primary-700: #1f6b5c;
    --brand-primary-800: #1a4f4f;
    --brand-primary-900: #123C3F;   /* extra-dark-green */
    --brand-primary-950: #0a2325;

    /* Brand Secondary - light-green accent */
    --brand-secondary-500: #6FCE74;
    --brand-secondary-600: #3fae70;
    --brand-secondary-700: #2c8f6a;

    /* Brand Gradients — FLIXIBLE to MODERN (signature gradient) */
    --brand-gradient-primary:   linear-gradient(135deg, var(--brand-flixible) 0%, var(--brand-modern) 100%);
    --brand-gradient-secondary: linear-gradient(135deg, var(--brand-modern)    0%, var(--brand-modern-blue) 100%);
    --brand-gradient-accent:    linear-gradient(135deg, var(--brand-modern-blue) 0%, var(--brand-flixible) 100%);
    --brand-gradient-full:      linear-gradient(135deg, var(--brand-flixible) 0%, var(--brand-modern) 50%, var(--brand-modern-blue) 100%);

    /* Landing Page Specific Colors */
    --landing-hero-bg: var(--theme-bg-primary);
    --landing-section-bg: var(--theme-card-bg);
    --landing-accent-bg: var(--brand-primary-50);
    --landing-accent-text: var(--brand-modern);

    /* Interactive Elements */
    --landing-button-primary-bg: var(--brand-gradient-primary);
    --landing-button-primary-hover: linear-gradient(135deg, var(--brand-modern) 0%, var(--brand-modern-blue) 100%);
    --landing-button-secondary-bg: transparent;
    --landing-button-secondary-border: var(--brand-modern-blue);
    --landing-button-secondary-text: var(--brand-modern);

    /* Cards & Components */
    --landing-card-bg: var(--theme-card-bg);
    --landing-card-border: var(--theme-border-light);
    --landing-card-shadow: 0 4px 20px rgba(13, 14, 46, 0.12);
    --landing-card-shadow-hover: 0 8px 30px rgba(26, 79, 79, 0.20);
    
    /* Glassmorphism Effects */
    --landing-glass-bg: rgba(255, 255, 255, 0.1);
    --landing-glass-border: rgba(255, 255, 255, 0.2);
    --landing-glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    --landing-glass-backdrop: blur(10px);
    
    /* Typography Enhancements */
    --landing-heading-primary: var(--theme-text-primary);
    --landing-heading-gradient: var(--brand-gradient-secondary);
    --landing-text-secondary: var(--theme-text-secondary);
    --landing-text-muted: var(--theme-text-muted);
}

/* Dark Theme Overrides */
.app-dark {
    --landing-hero-bg:         #08201f;
    --landing-section-bg:      #163f3f;
    --landing-accent-bg:       rgba(111, 206, 116, 0.12);
    --landing-accent-text:     #6FCE74;

    --landing-card-bg:         #163f3f;
    --landing-card-border:     rgba(111, 206, 116, 0.2);
    --landing-card-shadow:     0 4px 24px rgba(0, 0, 0, 0.5);
    --landing-card-shadow-hover: 0 8px 32px rgba(111, 206, 116, 0.3);

    --landing-glass-bg:        rgba(111, 206, 116, 0.08);
    --landing-glass-border:    rgba(111, 206, 116, 0.2);
    --landing-glass-shadow:    0 8px 32px rgba(0, 0, 0, 0.4);

    --landing-button-secondary-text: #6FCE74;
    --landing-button-secondary-border: rgba(111, 206, 116, 0.5);
}

/* Landing Page Component Styles */

/* Hero Sections */
.landing-hero {
    background: var(--landing-hero-bg);
    position: relative;
    overflow: hidden;
}

.landing-hero-title {
    font-size: clamp(2.5rem, 5vw, 4rem);
    font-weight: 700;
    line-height: 1.1;
    color: var(--landing-heading-primary);
    margin-bottom: 1.5rem;
}

.landing-hero-title .gradient-text {
    background: var(--landing-heading-gradient);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

.landing-hero-description {
    font-size: 1.125rem;
    line-height: 1.7;
    color: var(--landing-text-secondary);
    max-width: 42rem;
    margin: 0 auto 2rem;
}

/* ==============================================
   STANDARDIZED BUTTON SYSTEM
   ============================================== */

/* Enhanced Button CSS Variables */
:root {
    /* Button Base Properties */
    --btn-font-family: var(--p-font-family);
    --btn-font-weight: 600;
    --btn-border-radius: 0.75rem;
    --btn-transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    --btn-focus-ring: 0 0 0 3px rgba(34, 197, 94, 0.2);
    --btn-disabled-opacity: 0.6;
    
    /* Button Sizes */
    --btn-sm-padding: 0.5rem 1rem;
    --btn-sm-font-size: 0.875rem;
    --btn-sm-height: 2.25rem;
    
    --btn-md-padding: 0.75rem 1.5rem;
    --btn-md-font-size: 1rem;
    --btn-md-height: 2.75rem;
    
    --btn-lg-padding: 1rem 2rem;
    --btn-lg-font-size: 1.125rem;
    --btn-lg-height: 3.25rem;
    
    --btn-xl-padding: 1.25rem 2.5rem;
    --btn-xl-font-size: 1.25rem;
    --btn-xl-height: 3.75rem;
    
    /* Primary Button */
    --btn-primary-bg: linear-gradient(135deg, var(--brand-primary-500), var(--brand-primary-600));
    --btn-primary-bg-hover: linear-gradient(135deg, var(--brand-primary-600), var(--brand-primary-700));
    --btn-primary-text: #ffffff;
    --btn-primary-shadow: 0 4px 15px rgba(34, 197, 94, 0.25);
    --btn-primary-shadow-hover: 0 6px 20px rgba(34, 197, 94, 0.35);
    --btn-primary-border: transparent;
    
    /* Secondary Button */
    --btn-secondary-bg: transparent;
    --btn-secondary-bg-hover: var(--brand-primary-500);
    --btn-secondary-text: var(--brand-primary-600);
    --btn-secondary-text-hover: #ffffff;
    --btn-secondary-border: 2px solid var(--brand-primary-500);
    --btn-secondary-shadow: 0 2px 8px rgba(34, 197, 94, 0.1);
    --btn-secondary-shadow-hover: 0 4px 15px rgba(34, 197, 94, 0.25);
    
    /* Outline Button */
    --btn-outline-bg: transparent;
    --btn-outline-bg-hover: var(--brand-primary-50);
    --btn-outline-text: var(--brand-primary-600);
    --btn-outline-text-hover: var(--brand-primary-700);
    --btn-outline-border: 1px solid var(--brand-primary-300);
    --btn-outline-border-hover: 1px solid var(--brand-primary-500);
    
    /* Ghost Button */
    --btn-ghost-bg: transparent;
    --btn-ghost-bg-hover: var(--brand-primary-50);
    --btn-ghost-text: var(--theme-text-secondary);
    --btn-ghost-text-hover: var(--brand-primary-600);
    --btn-ghost-border: transparent;
    
    /* Success Button */
    --btn-success-bg: linear-gradient(135deg, #22c55e, #16a34a);
    --btn-success-bg-hover: linear-gradient(135deg, #16a34a, #15803d);
    --btn-success-text: #ffffff;
    --btn-success-shadow: 0 4px 15px rgba(34, 197, 94, 0.25);
    
    /* Danger Button */
    --btn-danger-bg: linear-gradient(135deg, #ef4444, #dc2626);
    --btn-danger-bg-hover: linear-gradient(135deg, #dc2626, #b91c1c);
    --btn-danger-text: #ffffff;
    --btn-danger-shadow: 0 4px 15px rgba(239, 68, 68, 0.25);
}

/* Dark Theme Button Overrides - Enhanced */
.app-dark {
    /* Button Primary - Enhanced contrast */
    --btn-primary-bg: linear-gradient(135deg, var(--brand-primary-500), var(--brand-primary-600));
    --btn-primary-bg-hover: linear-gradient(135deg, var(--brand-primary-400), var(--brand-primary-500));
    --btn-primary-shadow: 0 4px 15px rgba(34, 197, 94, 0.4);
    --btn-primary-shadow-hover: 0 6px 20px rgba(34, 197, 94, 0.5);
    
    /* Button Secondary - Better dark mode visibility */
    --btn-secondary-text: var(--brand-primary-400);
    --btn-secondary-text-hover: var(--p-surface-0);
    --btn-secondary-border: 2px solid var(--brand-primary-400);
    --btn-secondary-bg-hover: var(--brand-primary-500);
    --btn-secondary-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    --btn-secondary-shadow-hover: 0 4px 15px rgba(34, 197, 94, 0.4);
    
    /* Button Outline - Dark mode optimized */
    --btn-outline-bg-hover: rgba(34, 197, 94, 0.15);
    --btn-outline-text: var(--brand-primary-400);
    --btn-outline-text-hover: var(--brand-primary-300);
    --btn-outline-border: 1px solid var(--brand-primary-600);
    --btn-outline-border-hover: 1px solid var(--brand-primary-400);
    
    /* Button Ghost - Subtle dark mode interaction */
    --btn-ghost-bg-hover: rgba(34, 197, 94, 0.1);
    --btn-ghost-text: var(--p-surface-300);
    --btn-ghost-text-hover: var(--brand-primary-400);
    
    /* Enhanced button shadows for dark mode */
    --btn-success-shadow: 0 4px 15px rgba(34, 197, 94, 0.4);
    --btn-danger-shadow: 0 4px 15px rgba(239, 68, 68, 0.4);
    
    /* Focus ring for dark mode */
    --btn-focus-ring: 0 0 0 3px rgba(34, 197, 94, 0.3);
    
    /* Disabled state for dark mode */
    --btn-disabled-opacity: 0.5;
}

/* ==============================================
   BUTTON BASE CLASSES
   ============================================== */

/* Base Button Class */
.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    font-family: var(--btn-font-family);
    font-weight: var(--btn-font-weight);
    border-radius: var(--btn-border-radius);
    transition: var(--btn-transition);
    cursor: pointer;
    outline: none;
    text-decoration: none;
    user-select: none;
    position: relative;
    overflow: hidden;
    white-space: nowrap;
}

.btn:focus {
    box-shadow: var(--btn-focus-ring);
}

.btn:disabled {
    opacity: var(--btn-disabled-opacity);
    cursor: not-allowed;
    pointer-events: none;
}

/* Button Sizes */
.btn-sm {
    padding: var(--btn-sm-padding);
    font-size: var(--btn-sm-font-size);
    min-height: var(--btn-sm-height);
}

.btn-md {
    padding: var(--btn-md-padding);
    font-size: var(--btn-md-font-size);
    min-height: var(--btn-md-height);
}

.btn-lg {
    padding: var(--btn-lg-padding);
    font-size: var(--btn-lg-font-size);
    min-height: var(--btn-lg-height);
}

.btn-xl {
    padding: var(--btn-xl-padding);
    font-size: var(--btn-xl-font-size);
    min-height: var(--btn-xl-height);
}

/* Button Variants */
.btn-primary {
    background: var(--btn-primary-bg);
    color: var(--btn-primary-text);
    border: var(--btn-primary-border);
    box-shadow: var(--btn-primary-shadow);
}

.btn-primary:hover:not(:disabled) {
    background: var(--btn-primary-bg-hover);
    box-shadow: var(--btn-primary-shadow-hover);
    transform: translateY(-1px);
}

.btn-secondary {
    background: var(--btn-secondary-bg);
    color: var(--btn-secondary-text);
    border: var(--btn-secondary-border);
    box-shadow: var(--btn-secondary-shadow);
}

.btn-secondary:hover:not(:disabled) {
    background: var(--btn-secondary-bg-hover);
    color: var(--btn-secondary-text-hover);
    box-shadow: var(--btn-secondary-shadow-hover);
    transform: translateY(-1px);
}

.btn-outline {
    background: var(--btn-outline-bg);
    color: var(--btn-outline-text);
    border: var(--btn-outline-border);
}

.btn-outline:hover:not(:disabled) {
    background: var(--btn-outline-bg-hover);
    color: var(--btn-outline-text-hover);
    border: var(--btn-outline-border-hover);
}

.btn-ghost {
    background: var(--btn-ghost-bg);
    color: var(--btn-ghost-text);
    border: var(--btn-ghost-border);
}

.btn-ghost:hover:not(:disabled) {
    background: var(--btn-ghost-bg-hover);
    color: var(--btn-ghost-text-hover);
}

.btn-success {
    background: var(--btn-success-bg);
    color: var(--btn-success-text);
    border: transparent;
    box-shadow: var(--btn-success-shadow);
}

.btn-success:hover:not(:disabled) {
    background: var(--btn-success-bg-hover);
    transform: translateY(-1px);
}

.btn-danger {
    background: var(--btn-danger-bg);
    color: var(--btn-danger-text);
    border: transparent;
    box-shadow: var(--btn-danger-shadow);
}

.btn-danger:hover:not(:disabled) {
    background: var(--btn-danger-bg-hover);
    transform: translateY(-1px);
}

/* Icon Buttons */
.btn-icon {
    padding: 0.75rem;
    min-width: 2.75rem;
    min-height: 2.75rem;
}

.btn-icon.btn-sm {
    padding: 0.5rem;
    min-width: 2.25rem;
    min-height: 2.25rem;
}

.btn-icon.btn-lg {
    padding: 1rem;
    min-width: 3.25rem;
    min-height: 3.25rem;
}

/* Full Width Button */
.btn-full {
    width: 100%;
}

/* Button Groups */
.btn-group {
    display: inline-flex;
    align-items: center;
}

.btn-group .btn {
    border-radius: 0;
}

.btn-group .btn:first-child {
    border-top-left-radius: var(--btn-border-radius);
    border-bottom-left-radius: var(--btn-border-radius);
}

.btn-group .btn:last-child {
    border-top-right-radius: var(--btn-border-radius);
    border-bottom-right-radius: var(--btn-border-radius);
}

.btn-group .btn:not(:last-child) {
    border-right-width: 0;
}

/* Button Loading State */
.btn-loading {
    position: relative;
    color: transparent !important;
    pointer-events: none;
}

.btn-loading::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 1rem;
    height: 1rem;
    border: 2px solid currentColor;
    border-radius: 50%;
    border-top-color: transparent;
    animation: btn-spin 1s linear infinite;
    color: inherit;
}

@keyframes btn-spin {
    to {
        transform: translate(-50%, -50%) rotate(360deg);
    }
}

/* Button with Badge */
.btn-badge {
    position: relative;
}

.btn-badge .badge {
    position: absolute;
    top: -0.5rem;
    right: -0.5rem;
    background: var(--btn-danger-bg);
    color: white;
    font-size: 0.75rem;
    padding: 0.125rem 0.375rem;
    border-radius: 9999px;
    min-width: 1.25rem;
    height: 1.25rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
}

/* Floating Action Button */
.btn-fab {
    position: fixed;
    bottom: 1.5rem;
    right: 1.5rem;
    z-index: 50;
    border-radius: 50%;
    padding: 1rem;
    min-width: 3.5rem;
    min-height: 3.5rem;
    box-shadow: 0 8px 25px rgba(34, 197, 94, 0.3);
}

.btn-fab:hover {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 12px 35px rgba(34, 197, 94, 0.4);
}

/* Responsive Button Adjustments */
@media (max-width: 640px) {
    .btn-xl {
        padding: var(--btn-lg-padding);
        font-size: var(--btn-lg-font-size);
        min-height: var(--btn-lg-height);
    }
    
    .btn-lg {
        padding: var(--btn-md-padding);
        font-size: var(--btn-md-font-size);
        min-height: var(--btn-md-height);
    }
    
    .btn-fab {
        bottom: 1rem;
        right: 1rem;
        padding: 0.875rem;
        min-width: 3rem;
        min-height: 3rem;
    }
}

/* ==============================================
   BUTTON SYSTEM USAGE GUIDE (CSS Comments)
   ============================================== 
   
   Basic Usage:
   - .btn (required base class)
   - .btn-primary, .btn-secondary, .btn-outline, .btn-ghost (variants)
   - .btn-sm, .btn-md, .btn-lg, .btn-xl (sizes)
   - .btn-icon (for icon-only buttons)
   - .btn-full (full width)
   
   Examples:
   <button class="btn btn-primary btn-lg">Primary Large</button>
   <button class="btn btn-secondary btn-md">Secondary Medium</button>
   <button class="btn btn-outline btn-sm">Outline Small</button>
   <button class="btn btn-ghost btn-icon"><i class="pi pi-heart"></i></button>
   
   Special States:
   - .btn-loading (shows spinner)
   - .btn-badge (with notification badge)
   - .btn-fab (floating action button)
   
   Groups:
   <div class="btn-group">
     <button class="btn btn-outline">Left</button>
     <button class="btn btn-outline">Middle</button>
     <button class="btn btn-outline">Right</button>
   </div>
   
   Dark Mode:
   All buttons automatically adapt to dark/light themes via CSS variables.
   No additional classes needed.
   
   ============================================== */

/* ==============================================
   LEGACY LANDING BUTTON CLASSES (For Backwards Compatibility)
   ============================================== */

/* CTA Buttons - Updated to use new system */
.landing-cta-primary,
.landing-button-primary {
    /* Inherit from btn system */
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    font-family: var(--btn-font-family);
    font-weight: var(--btn-font-weight);
    border-radius: var(--btn-border-radius);
    transition: var(--btn-transition);
    cursor: pointer;
    outline: none;
    text-decoration: none;
    user-select: none;
    position: relative;
    overflow: hidden;
    white-space: nowrap;
    
    /* Primary styling */
    background: var(--btn-primary-bg);
    color: var(--btn-primary-text);
    border: var(--btn-primary-border);
    box-shadow: var(--btn-primary-shadow);
    
    /* Large size */
    padding: var(--btn-lg-padding);
    font-size: var(--btn-lg-font-size);
    min-height: var(--btn-lg-height);
}

.landing-cta-primary:hover:not(:disabled),
.landing-button-primary:hover:not(:disabled) {
    background: var(--btn-primary-bg-hover);
    box-shadow: var(--btn-primary-shadow-hover);
    transform: translateY(-1px);
}

.landing-cta-secondary,
.landing-button-secondary {
    /* Inherit from btn system */
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    font-family: var(--btn-font-family);
    font-weight: var(--btn-font-weight);
    border-radius: var(--btn-border-radius);
    transition: var(--btn-transition);
    cursor: pointer;
    outline: none;
    text-decoration: none;
    user-select: none;
    position: relative;
    overflow: hidden;
    white-space: nowrap;
    
    /* Secondary styling */
    background: var(--btn-secondary-bg);
    color: var(--btn-secondary-text);
    border: var(--btn-secondary-border);
    box-shadow: var(--btn-secondary-shadow);
    
    /* Large size */
    padding: var(--btn-lg-padding);
    font-size: var(--btn-lg-font-size);
    min-height: var(--btn-lg-height);
}

.landing-cta-secondary:hover:not(:disabled),
.landing-button-secondary:hover:not(:disabled) {
    background: var(--btn-secondary-bg-hover);
    color: var(--btn-secondary-text-hover);
    box-shadow: var(--btn-secondary-shadow-hover);
    transform: translateY(-1px);
}

/* Feature Cards */
.landing-feature-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin: 3rem 0;
}

.landing-feature-item {
    background: var(--landing-card-bg);
    border: 1px solid var(--landing-card-border);
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: var(--landing-card-shadow);
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
}

.landing-feature-item:hover {
    transform: translateY(-4px);
    box-shadow: var(--landing-card-shadow-hover);
    border-color: var(--brand-primary-300);
}

.landing-feature-item::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--brand-gradient-primary);
    opacity: 0;
    transition: opacity 0.3s ease;
}

.landing-feature-item:hover::before {
    opacity: 1;
}

.landing-feature-icon {
    width: 3rem;
    height: 3rem;
    background: var(--brand-gradient-primary);
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.5rem;
    color: white;
    font-size: 1.5rem;
}

.landing-feature-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--landing-heading-primary);
    margin-bottom: 1rem;
}

.landing-feature-description {
    color: var(--landing-text-secondary);
    line-height: 1.6;
}

/* Pricing Cards */
.landing-pricing-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
    margin: 3rem 0;
}

.landing-pricing-card {
    background: var(--landing-card-bg);
    border: 1px solid var(--landing-card-border);
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: var(--landing-card-shadow);
    transition: all 0.3s ease;
    position: relative;
    text-align: center;
}

.landing-pricing-card.featured {
    border-color: var(--brand-primary-500);
    box-shadow: 0 8px 30px rgba(34, 197, 94, 0.2);
    transform: scale(1.05);
}

.landing-pricing-card:hover {
    transform: translateY(-4px) scale(1.02);
    box-shadow: var(--landing-card-shadow-hover);
}

.landing-pricing-badge {
    background: var(--brand-gradient-primary);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 2rem;
    font-size: 0.875rem;
    font-weight: 600;
    position: absolute;
    top: -12px;
    left: 50%;
    transform: translateX(-50%);
}

/* Glassmorphism Components */
.landing-glass {
    background: var(--landing-glass-bg);
    backdrop-filter: var(--landing-glass-backdrop);
    border: 1px solid var(--landing-glass-border);
    box-shadow: var(--landing-glass-shadow);
}

.landing-glass-strong {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(15px);
    border: 1px solid rgba(255, 255, 255, 0.25);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}

/* Trust Indicators */
.landing-trust-badge {
    background: var(--landing-accent-bg);
    color: var(--landing-accent-text);
    padding: 0.5rem 1rem;
    border-radius: 2rem;
    font-size: 0.875rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 2rem;
}

.landing-stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 2rem;
    margin: 3rem 0;
}

.landing-stat-item {
    text-align: center;
    padding: 1.5rem;
}

.landing-stat-number {
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--brand-primary-600);
    display: block;
}

.landing-stat-label {
    color: var(--landing-text-secondary);
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-top: 0.5rem;
}

/* Responsive Adjustments */
@media (max-width: 768px) {
    .landing-hero-title {
        font-size: 2.5rem;
    }
    
    .landing-hero-description {
        font-size: 1rem;
    }
    
    .landing-cta-primary,
    .landing-cta-secondary {
        padding: 0.875rem 1.5rem;
        font-size: 0.9rem;
    }
    
    .landing-feature-grid,
    .landing-pricing-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
    }
    
    .landing-pricing-card.featured {
        transform: none;
    }
    
    .landing-stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 1.5rem;
    }
}

/* Animation Enhancements */
@keyframes landing-float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
}

@keyframes landing-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
}

.landing-float {
    animation: landing-float 6s ease-in-out infinite;
}

.landing-pulse {
    animation: landing-pulse 2s ease-in-out infinite;
}

/* LANDING PAGE STANDARDIZATION SYSTEM */

/* ========================= */
/* SECTION LAYOUTS */
/* ========================= */

/* Base Section Container */
.landing-section {
    position: relative;
    width: 100%;
    padding: 5rem 0;
    overflow: hidden;
}

.landing-section-sm {
    padding: 3rem 0;
}

.landing-section-lg {
    padding: 8rem 0;
}

.landing-section-xl {
    padding: 10rem 0;
}

/* Container System */
.landing-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;
}

.landing-container-sm {
    max-width: 800px;
}

.landing-container-lg {
    max-width: 1400px;
}

.landing-container-full {
    max-width: none;
    padding: 0 2rem;
}

/* Hero Sections */
.landing-hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 8rem 0;
    position: relative;
}

.landing-hero-content {
    max-width: 900px;
    margin: 0 auto;
    z-index: 2;
}

.landing-hero-title {
    font-size: clamp(2.5rem, 8vw, 4.5rem);
    font-weight: 700;
    line-height: 1.1;
    margin-bottom: 1.5rem;
    color: var(--landing-heading-primary);
}

.landing-hero-title-lg {
    font-size: clamp(3rem, 10vw, 6rem);
}

.landing-hero-subtitle {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--brand-primary-600);
    margin-bottom: 1rem;
    display: block;
}

.landing-hero-description {
    font-size: clamp(1rem, 2.5vw, 1.25rem);
    line-height: 1.6;
    color: var(--landing-text-secondary);
    margin-bottom: 2.5rem;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
}

.landing-hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;
    align-items: center;
    margin-bottom: 3rem;
}

/* ========================= */
/* GRID SYSTEMS */
/* ========================= */

.landing-grid {
    display: grid;
    gap: 2rem;
}

.landing-grid-1 { grid-template-columns: 1fr; }
.landing-grid-2 { grid-template-columns: repeat(2, 1fr); }
.landing-grid-3 { grid-template-columns: repeat(3, 1fr); }
.landing-grid-4 { grid-template-columns: repeat(4, 1fr); }

.landing-grid-auto {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.landing-grid-auto-sm {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

.landing-grid-auto-lg {
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
}

/* Gap Variations */
.landing-grid-gap-sm { gap: 1rem; }
.landing-grid-gap-lg { gap: 3rem; }
.landing-grid-gap-xl { gap: 4rem; }

/* ========================= */
/* CARD SYSTEM */
/* ========================= */

.landing-card {
    background: var(--landing-card-bg);
    border: 1px solid var(--landing-card-border);
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: var(--landing-card-shadow);
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
}

.landing-card-sm {
    padding: 1.5rem;
    border-radius: 0.75rem;
}

.landing-card-lg {
    padding: 3rem;
    border-radius: 1.5rem;
}

.landing-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--landing-card-shadow-hover);
    border-color: var(--brand-primary-300);
}

.landing-card-flat {
    box-shadow: none;
    border: 1px solid var(--landing-card-border);
}

.landing-card-glass {
    background: var(--landing-glass-bg);
    backdrop-filter: var(--landing-glass-backdrop);
    border: 1px solid var(--landing-glass-border);
    box-shadow: var(--landing-glass-shadow);
}

.landing-card-featured {
    border-color: var(--brand-primary-500);
    box-shadow: 0 8px 30px rgba(34, 197, 94, 0.2);
    position: relative;
}

.landing-card-featured::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--brand-gradient-primary);
}

/* ========================= */
/* TYPOGRAPHY SYSTEM */
/* ========================= */

.landing-title {
    font-size: clamp(2rem, 5vw, 3rem);
    font-weight: 700;
    line-height: 1.2;
    color: var(--landing-heading-primary);
    margin-bottom: 1rem;
}

.landing-title-sm {
    font-size: clamp(1.5rem, 4vw, 2rem);
}

.landing-title-lg {
    font-size: clamp(2.5rem, 6vw, 4rem);
}

.landing-subtitle {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--brand-primary-600);
    margin-bottom: 0.5rem;
    display: block;
}

.landing-description {
    font-size: 1rem;
    line-height: 1.6;
    color: var(--landing-text-secondary);
    margin-bottom: 1.5rem;
}

.landing-description-lg {
    font-size: 1.125rem;
    line-height: 1.7;
}

.landing-text-center {
    text-align: center;
}

.landing-text-left {
    text-align: left;
}

/* ========================= */
/* COMPONENT PATTERNS */
/* ========================= */

/* Feature Items */
.landing-feature {
    background: var(--landing-card-bg);
    border: 1px solid var(--landing-card-border);
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: var(--landing-card-shadow);
    transition: all 0.3s ease;
    text-align: center;
}

.landing-feature:hover {
    transform: translateY(-4px);
    box-shadow: var(--landing-card-shadow-hover);
    border-color: var(--brand-primary-300);
}

.landing-feature-icon {
    width: 4rem;
    height: 4rem;
    background: var(--brand-gradient-primary);
    border-radius: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    color: white;
    font-size: 1.5rem;
}

.landing-feature-icon-sm {
    width: 3rem;
    height: 3rem;
    font-size: 1.25rem;
}

.landing-feature-icon-lg {
    width: 5rem;
    height: 5rem;
    font-size: 2rem;
}

.landing-feature-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--landing-heading-primary);
    margin-bottom: 1rem;
}

.landing-feature-description {
    color: var(--landing-text-secondary);
    line-height: 1.6;
}

/* Pricing Cards */
.landing-pricing {
    background: var(--landing-card-bg);
    border: 1px solid var(--landing-card-border);
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: var(--landing-card-shadow);
    transition: all 0.3s ease;
    text-align: center;
    position: relative;
}

.landing-pricing:hover {
    transform: translateY(-4px);
    box-shadow: var(--landing-card-shadow-hover);
}

.landing-pricing-featured {
    border-color: var(--brand-primary-500);
    box-shadow: 0 8px 30px rgba(34, 197, 94, 0.2);
    transform: scale(1.05);
}

.landing-pricing-badge {
    background: var(--brand-gradient-primary);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 2rem;
    font-size: 0.875rem;
    font-weight: 600;
    position: absolute;
    top: -12px;
    left: 50%;
    transform: translateX(-50%);
}

.landing-pricing-price {
    font-size: 3rem;
    font-weight: 700;
    color: var(--landing-heading-primary);
    margin-bottom: 0.5rem;
}

.landing-pricing-period {
    color: var(--landing-text-secondary);
    font-size: 0.875rem;
    margin-bottom: 1.5rem;
}

/* Trust Indicators */
.landing-trust {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    margin: 3rem 0;
}

.landing-trust-text {
    font-size: 0.875rem;
    color: var(--landing-text-secondary);
    font-weight: 500;
}

.landing-trust-rating {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #f59e0b;
}

.landing-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 2rem;
    margin: 3rem 0;
}

.landing-stat {
    text-align: center;
    padding: 1.5rem;
}

.landing-stat-number {
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--brand-primary-600);
    display: block;
    margin-bottom: 0.5rem;
}

.landing-stat-label {
    color: var(--landing-text-secondary);
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

/* ========================= */
/* ANIMATION UTILITIES */
/* ========================= */

.landing-animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
}

.landing-fade-in {
    animation: landingFadeIn 0.8s ease forwards;
}

.landing-slide-up {
    animation: landingSlideUp 0.8s ease forwards;
}

.landing-scale-in {
    animation: landingScaleIn 0.8s ease forwards;
}

@keyframes landingFadeIn {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes landingSlideUp {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes landingScaleIn {
    to {
        opacity: 1;
        transform: scale(1);
    }
}

/* Stagger Animation Classes */
.landing-stagger-children > * {
    opacity: 0;
    transform: translateY(30px);
}

.landing-stagger-children.animate > *:nth-child(1) { animation: landingFadeIn 0.6s ease 0.1s forwards; }
.landing-stagger-children.animate > *:nth-child(2) { animation: landingFadeIn 0.6s ease 0.2s forwards; }
.landing-stagger-children.animate > *:nth-child(3) { animation: landingFadeIn 0.6s ease 0.3s forwards; }
.landing-stagger-children.animate > *:nth-child(4) { animation: landingFadeIn 0.6s ease 0.4s forwards; }
.landing-stagger-children.animate > *:nth-child(5) { animation: landingFadeIn 0.6s ease 0.5s forwards; }
.landing-stagger-children.animate > *:nth-child(6) { animation: landingFadeIn 0.6s ease 0.6s forwards; }

/* ========================= */
/* RESPONSIVE UTILITIES */
/* ========================= */

@media (max-width: 768px) {
    .landing-hero {
        padding: 6rem 0;
        min-height: auto;
    }
    
    .landing-hero-title {
        font-size: 2.5rem;
    }
    
    .landing-hero-actions {
        flex-direction: column;
    }
    
    .landing-grid-2,
    .landing-grid-3,
    .landing-grid-4 {
        grid-template-columns: 1fr;
    }
    
    .landing-container {
        padding: 0 1rem;
    }
    
    .landing-section {
        padding: 3rem 0;
    }
    
    .landing-section-lg {
        padding: 5rem 0;
    }
    
    .landing-section-xl {
        padding: 6rem 0;
    }
    
    .landing-card {
        padding: 1.5rem;
    }
    
    .landing-pricing-featured {
        transform: none;
    }
    
    .landing-stats {
        grid-template-columns: repeat(2, 1fr);
        gap: 1.5rem;
    }
}

@media (max-width: 480px) {
    .landing-hero-actions {
        gap: 0.75rem;
    }
    
    .btn {
        width: 100%;
    }
    
    .landing-grid-gap-lg,
    .landing-grid-gap-xl {
        gap: 1.5rem;
    }
    
    .landing-stats {
        grid-template-columns: 1fr;
    }
}

/* Utility Classes */
.landing-gradient-text {
    background: var(--brand-gradient-secondary);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

.landing-brand-shadow {
    box-shadow: 0 4px 20px rgba(34, 197, 94, 0.15);
}

.landing-brand-shadow-lg {
    box-shadow: 0 8px 30px rgba(34, 197, 94, 0.2);
}

.landing-center {
    display: flex;
    align-items: center;
    justify-content: center;
}

.landing-space-y-1 > * + * { margin-top: 0.25rem; }
.landing-space-y-2 > * + * { margin-top: 0.5rem; }
.landing-space-y-3 > * + * { margin-top: 0.75rem; }
.landing-space-y-4 > * + * { margin-top: 1rem; }
.landing-space-y-6 > * + * { margin-top: 1.5rem; }
.landing-space-y-8 > * + * { margin-top: 2rem; }


























.router-link-exact-active{
    background-color: var(--p-primary-10) !important;
}

/* new css */

.bg-surface-200\/75 {
    background-color: var(--p-primary-10) !important;
}

/* Duplicate removed: invalid --p-gradient-background overwrote avatars with empty/white fill */

.stat-icon-container {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex
;
    transition: transform 0.3s 
ease;
    background: rgba(255, 255, 255, 0.25);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
}

/* PrimeVue Button Styling with Theme Gradient */
:deep(.p-button),
:deep(.p-button-primary),
:deep(.p-button-success),
:deep(.p-button-info),
:deep(.p-button-warning),
:deep(.p-button-help),
:deep(.p-button-danger) {
    background: var(--p-gradient-background) !important;
    border: 1px solid rgba(255, 255, 255, 0.2) !important;
    color: #ffffff !important;
    transition: all 0.3s ease !important;
    box-shadow: 0 2px 8px rgba(30, 64, 55, 0.2) !important;
}

:deep(.p-button:hover),
:deep(.p-button-primary:hover),
:deep(.p-button-success:hover),
:deep(.p-button-info:hover),
:deep(.p-button-warning:hover),
:deep(.p-button-help:hover),
:deep(.p-button-danger:hover) {
    background: linear-gradient(180deg, #1a3730 0%, #265142 50%, #296040 100%) !important;
    transform: translateY(-1px) !important;
    box-shadow: 0 4px 12px rgba(30, 64, 55, 0.3) !important;
}

/* Secondary and outlined buttons */
:deep(.p-button-secondary),
:deep(.p-button-outlined) {
    background: transparent !important;
    border: 1px solid var(--p-gradient-background) !important;
    color: #2d5f47 !important;
    background-image: linear-gradient(var(--p-gradient-background), var(--p-gradient-background)) !important;
    background-size: 0 100% !important;
    background-repeat: no-repeat !important;
    transition: all 0.3s ease !important;
}

:deep(.p-button-secondary:hover),
:deep(.p-button-outlined:hover) {
    background-size: 100% 100% !important;
    color: #ffffff !important;
    transform: translateY(-1px) !important;
    box-shadow: 0 4px 12px rgba(30, 64, 55, 0.2) !important;
}

/* Text buttons */
:deep(.p-button-text) {
    background: transparent !important;
    border: none !important;
    color: #2d5f47 !important;
    transition: all 0.3s ease !important;
}

:deep(.p-button-text:hover) {
    background: rgba(45, 95, 71, 0.1) !important;
    transform: translateY(-1px) !important;
}

/* Link buttons */
:deep(.p-button-link) {
    background: transparent !important;
    border: none !important;
    color: #2d5f47 !important;
    text-decoration: underline !important;
    transition: all 0.3s ease !important;
}

:deep(.p-button-link:hover) {
    color: #1e4037 !important;
    transform: translateY(-1px) !important;
}

/* Disabled state */
:deep(.p-button:disabled),
:deep(.p-button-primary:disabled),
:deep(.p-button-secondary:disabled),
:deep(.p-button-outlined:disabled),
:deep(.p-button-text:disabled),
:deep(.p-button-link:disabled) {
    background: #e5e7eb !important;
    border-color: #d1d5db !important;
    color: #9ca3af !important;
    cursor: not-allowed !important;
    transform: none !important;
    box-shadow: none !important;
}
</style>
