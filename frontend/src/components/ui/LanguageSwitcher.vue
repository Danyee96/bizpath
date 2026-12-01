<template>
  <div class="relative">
    <!-- Language Switcher Button -->
    <button
      @click="toggleDropdown"
      :class="[
        'flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 rounded-md border transition-all duration-300',
        'hover:bg-surface-100 dark:hover:bg-surface-800',
        'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1',
        'text-surface-700 dark:text-surface-300 min-w-[3rem] sm:min-w-[4rem]',
        isDropdownOpen ? 'bg-surface-100 dark:bg-surface-800' : 'bg-surface-0 dark:bg-surface-950'
      ]"
      :aria-label="`Current language: ${currentLanguageData.name}. Click to switch to ${getOppositeLanguageName()}.`"
      :aria-expanded="isDropdownOpen"
      aria-haspopup="true"
    >
      <!-- Flag Icon - Shows opposite language flag -->
      <span class="text-base sm:text-lg leading-none" :title="`Switch to ${getOppositeLanguageName()}`">
        {{ getOppositeLanguageFlag() }}
      </span>
      
      <!-- Language Code (hidden on small screens, shown on larger) -->
      <span class="hidden md:block text-xs sm:text-sm font-medium">
        {{ currentLanguageData.code.toUpperCase() }}
      </span>
      
      <!-- Dropdown Arrow (hidden on very small screens) -->
      <i 
        :class="[
          'pi pi-chevron-down text-xs transition-transform duration-200 hidden sm:block',
          isDropdownOpen ? 'rotate-180' : '',
          getIconDirection(false)
        ]"
      />
    </button>

    <!-- Dropdown Menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-75 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <div
        v-show="isDropdownOpen"
        :class="[
          'absolute z-50 mt-2 w-48 origin-top-right rounded-md',
          'bg-surface-0 dark:bg-surface-900 border border-surface-200 dark:border-surface-700',
          'shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none',
          position.right('0')
        ]"
        role="menu"
        aria-orientation="vertical"
        @click.stop
      >
        <div class="py-1" role="none">
          <button
            v-for="(language, code) in availableLanguages"
            :key="code"
            @click="selectLanguage(code)"
            :class="[
              'group flex items-center justify-between w-full px-4 py-3 text-sm',
              'transition-colors duration-150',
              currentLanguage === code
                ? 'bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300'
                : 'text-surface-700 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-800'
            ]"
            role="menuitem"
            :aria-current="currentLanguage === code ? 'true' : 'false'"
          >
            <div :class="['flex items-center gap-3', getFlexDirection()]">
              <!-- Flag -->
              <span class="text-lg" :title="language.nativeName">
                {{ language.flag }}
              </span>
              
              <!-- Language Info -->
              <div :class="['flex flex-col', textAlign.start()]">
                <span class="font-medium">{{ language.name }}</span>
                <span class="text-xs opacity-70">{{ language.nativeName }}</span>
              </div>
            </div>
            
            <!-- Current Indicator -->
            <i
              v-if="currentLanguage === code"
              :class="[
                'pi pi-check text-xs text-primary-600 dark:text-primary-400',
                spacing.marginLeft('2')
              ]"
            />
          </button>
        </div>
      </div>
    </transition>

    <!-- Overlay for mobile -->
    <div
      v-if="isDropdownOpen"
      class="fixed inset-0 z-40 md:hidden"
      @click="closeDropdown"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useDirection } from '@/composables/useDirection'
import { useLanguageStore } from '@/stores/language'

// Composables
const {
  isRtl,
  currentLanguage,
  getIconDirection,
  getFlexDirection,
  spacing,
  textAlign,
  position
} = useDirection()

const languageStore = useLanguageStore()

// Component state
const isDropdownOpen = ref(false)

// Computed properties
const currentLanguageData = computed(() => languageStore.getCurrentLanguage())
const availableLanguages = computed(() => languageStore.languages)

// Methods
const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value
}

const closeDropdown = () => {
  isDropdownOpen.value = false
}

const selectLanguage = (languageCode) => {
  if (languageCode !== currentLanguage.value) {
    languageStore.setLanguage(languageCode)
  }
  closeDropdown()
}

// Helper functions for opposite language display
const getOppositeLanguageFlag = () => {
  const oppositeLanguageCode = currentLanguage.value === 'en' ? 'ar' : 'en'
  return languageStore.languages[oppositeLanguageCode].flag
}

const getOppositeLanguageName = () => {
  const oppositeLanguageCode = currentLanguage.value === 'en' ? 'ar' : 'en'
  return languageStore.languages[oppositeLanguageCode].name
}

// Handle click outside
const handleClickOutside = (event) => {
  const dropdown = event.target.closest('.relative')
  if (!dropdown) {
    closeDropdown()
  }
}

// Handle escape key
const handleEscapeKey = (event) => {
  if (event.key === 'Escape') {
    closeDropdown()
  }
}

// Lifecycle
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleEscapeKey)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleEscapeKey)
})
</script>

<style scoped>
/* Custom styles for better mobile experience */
@media (max-width: 640px) {
  .relative {
    position: static;
  }
  
  .absolute {
    position: fixed;
    top: auto;
    bottom: 0;
    left: 0;
    right: 0;
    margin: 0;
    border-radius: 0.75rem 0.75rem 0 0;
    width: 100%;
    max-height: 50vh;
    overflow-y: auto;
  }
}
</style>