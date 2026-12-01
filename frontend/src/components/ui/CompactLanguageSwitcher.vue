<template>
  <button
    type="button"
    :title="switchTitle"
    :aria-label="ariaLabel"
    :class="[
      'flex items-center justify-center w-9 h-9 rounded-md border transition-all duration-300',
      'hover:bg-surface-100 dark:hover:bg-surface-800',
      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1',
      'text-surface-700 dark:text-surface-300',
      'bg-surface-0 dark:bg-surface-950'
    ]"
    @click="toggleLanguage"
  >
    <span
      class="text-lg leading-none transition-transform duration-300 transform"
      :class="currentLang.code === 'ar' ? 'scale-110' : 'scale-100'"
    >
      {{ oppositeFlag }}
    </span>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLanguageStore } from '@/stores/language'

const { t } = useI18n()
const languageStore = useLanguageStore()

const currentLang = computed(() => languageStore.languages[languageStore.currentLanguage])

const oppositeFlag = computed(() => {
  const oppositeLanguageCode = currentLang.value.code === 'en' ? 'ar' : 'en'
  return languageStore.languages[oppositeLanguageCode].flag
})

const switchTitle = computed(() =>
  currentLang.value.code === 'en' ? t('lang_switch_title_ar') : t('lang_switch_title_en'),
)

const ariaLabel = computed(() => `${t('lang_switch_title_ar')} / ${t('lang_switch_title_en')} · ${switchTitle.value}`)

function toggleLanguage() {
  languageStore.toggleLanguage()
}
</script>

<style scoped>
button {
  transition: all 0.3s ease;
}

button:hover span {
  transform: scale(1.1);
}
</style>
