import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import i18n from '@/i18n'

export const useLanguageStore = defineStore('language', () => {
  // State
  const currentLanguage = ref('ar')
  const direction = ref('rtl')
  const isRtl = ref(true)

  // Language options
  const languages = {
    en: {
      code: 'en',
      name: 'English',
      nativeName: 'English',
      // flag: '🇺🇸',
      flag: 'EN',
      direction: 'ltr'
    },
    ar: {
      code: 'ar',
      name: 'Arabic',
      nativeName: 'العربية',
      // flag: '🇸🇦',
      flag: 'AR',
      direction: 'rtl'
    }
  }

  // Initialize from localStorage or default to Arabic
  const initializeLanguage = () => {
    const savedLanguage = localStorage.getItem('app-language')
    const savedDirection = localStorage.getItem('app-direction')
    
    if (savedLanguage && languages[savedLanguage]) {
      currentLanguage.value = savedLanguage
      direction.value = savedDirection || languages[savedLanguage].direction
      isRtl.value = direction.value === 'rtl'
    } else {
      setLanguage('ar')
    }
    
    // Apply direction to document
    applyDirection()
  }

  // Set language and direction
  const setLanguage = (languageCode) => {
    if (!languages[languageCode]) {
      console.warn(`Language ${languageCode} is not supported`)
      return
    }

    const selectedLanguage = languages[languageCode]
    currentLanguage.value = languageCode
    direction.value = selectedLanguage.direction
    isRtl.value = direction.value === 'rtl'

    // Sync with Vue i18n
    i18n.global.locale.value = languageCode

    // Persist to localStorage
    localStorage.setItem('app-language', languageCode)
    localStorage.setItem('app-direction', direction.value)

    // Apply direction to document
    applyDirection()
  }

  // Toggle between languages
  const toggleLanguage = () => {
    const newLanguage = currentLanguage.value === 'en' ? 'ar' : 'en'
    setLanguage(newLanguage)
  }

  // Apply direction to document root
  const applyDirection = () => {
    const htmlElement = document.documentElement
    
    if (isRtl.value) {
      htmlElement.setAttribute('dir', 'rtl')
      htmlElement.classList.add('rtl')
      htmlElement.classList.remove('ltr')
    } else {
      htmlElement.setAttribute('dir', 'ltr')
      htmlElement.classList.add('ltr')
      htmlElement.classList.remove('rtl')
    }

    // Fix PrimeVue overlay positioning after direction change
    setTimeout(() => {
      fixPrimeVueOverlayPositioning()
    }, 100)

    // Emit custom event for other components to listen
    window.dispatchEvent(new CustomEvent('language-changed', {
      detail: {
        language: currentLanguage.value,
        direction: direction.value,
        isRtl: isRtl.value
      }
    }))
  }

  // Fix PrimeVue overlay positioning for RTL
  const fixPrimeVueOverlayPositioning = () => {
    const overlays = document.querySelectorAll('.p-menu-overlay, .p-dropdown-panel, .p-overlaypanel')
    
    overlays.forEach(overlay => {
      if (isRtl.value) {
        // Force RTL positioning
        overlay.style.left = 'auto'
        overlay.style.right = '0'
        overlay.style.transformOrigin = 'top right'
        overlay.style.direction = 'rtl'
      } else {
        // Reset to LTR positioning
        overlay.style.left = ''
        overlay.style.right = ''
        overlay.style.transformOrigin = 'top left'
        overlay.style.direction = 'ltr'
      }
    })
  }

  // Get current language object
  const getCurrentLanguage = () => {
    return languages[currentLanguage.value]
  }

  // Get direction-aware classes
  const getDirectionClasses = (baseClasses) => {
    if (typeof baseClasses === 'string') {
      return isRtl.value ? baseClasses.replace(/-(left|right)/g, (match, side) => {
        return side === 'left' ? '-right' : '-left'
      }) : baseClasses
    }
    return baseClasses
  }

  // Watch for changes and apply them
  watch([currentLanguage, direction], () => {
    applyDirection()
  })

  return {
    // State
    currentLanguage,
    direction,
    isRtl,
    languages,
    
    // Actions
    setLanguage,
    toggleLanguage,
    initializeLanguage,
    getCurrentLanguage,
    getDirectionClasses,
    applyDirection,
    fixPrimeVueOverlayPositioning
  }
})