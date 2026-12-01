<template>
  <div class="pt-3 sm:pt-4 lg:pt-6 mb-3 sm:mb-4 lg:mb-6" style="border-top: 1px solid var(--theme-border-light);">
    <!-- Calendar Header with Enhanced Switch -->
    <div class="flex items-center justify-between mb-3 sm:mb-4 lg:mb-5">
      <h3 class="text-sm lg:text-base font-bold" style="color: var(--theme-text-primary);">{{ t('calendar_widget_title') }}</h3>
      
      <!-- Enhanced Calendar Type Switcher with Loading -->
      <div class="relative">
        <Skeleton v-if="calendarLoading" height="32px" width="160px" class="rounded-full"></Skeleton>
        <div 
          v-else
          class="flex items-center rounded-full p-1 border shadow-sm transition-all duration-300"
          style="background: var(--theme-bg-secondary); border-color: var(--theme-border-medium);"
        >
          <!-- Gregorian Tab -->
          <button
            @click="switchToGregorian"
            :disabled="calendarLoading"
            class="relative px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 flex items-center gap-1.5 min-w-[70px] justify-center"
            :class="{
              'text-white shadow-md transform scale-105': calendarType === 'gregorian',
              'hover:opacity-80': calendarType !== 'gregorian'
            }"
            :style="calendarType === 'gregorian' 
              ? `background: var(--p-primary-600); box-shadow: 0 2px 8px var(--theme-card-shadow);` 
              : `background: transparent; color: var(--theme-text-secondary);`"
          >
            <i class="pi pi-calendar text-xs"></i>
            <span>{{ t('calendar_gregorian_short') }}</span>
          </button>
          
          <!-- Hijri Tab -->
          <button
            @click="switchToHijri"
            :disabled="calendarLoading"
            class="relative px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 flex items-center gap-1.5 min-w-[70px] justify-center"
            :class="{
              'text-white shadow-md transform scale-105': calendarType === 'hijri',
              'hover:opacity-80': calendarType !== 'hijri'
            }"
            :style="calendarType === 'hijri' 
              ? `background: var(--p-primary-600); box-shadow: 0 2px 8px var(--theme-card-shadow);` 
              : `background: transparent; color: var(--theme-text-secondary);`"
          >
            <i class="pi pi-moon text-xs"></i>
            <span>{{ t('calendar_hijri_short') }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Month Navigation with Skeleton -->
    <div class="flex items-center justify-between mb-3 sm:mb-4">
      <div v-if="calendarLoading" class="flex items-center justify-between w-full">
        <Skeleton height="32px" width="32px" class="rounded-full"></Skeleton>
        <Skeleton height="20px" width="120px" class="mx-3"></Skeleton>
        <Skeleton height="32px" width="32px" class="rounded-full"></Skeleton>
      </div>
      <template v-else>
        <Button 
          icon="pi pi-chevron-left" 
          size="small" 
          text 
          rounded 
          :disabled="calendarLoading"
          class="calendar-nav-button !w-8 !h-8"
          @click="changeMonth(-1)"
        />
        
        <!-- Month Display -->
        <div class="flex-1 text-center mx-3">
          <span class="text-sm lg:text-base font-bold text-gray-800 dark:text-surface-100">{{ currentMonth }}</span>
        </div>
        
        <Button 
          icon="pi pi-chevron-right" 
          size="small" 
          text 
          rounded 
          :disabled="calendarLoading"
          class="calendar-nav-button !w-8 !h-8"
          @click="changeMonth(1)"
        />
      </template>
    </div>
    
    <!-- Week Days Header with Loading -->
    <div class="grid grid-cols-7 gap-0.5 lg:gap-1 mb-2">
      <template v-if="calendarLoading">
        <Skeleton v-for="n in 7" :key="n" height="32px" class="rounded-lg"></Skeleton>
      </template>
      <template v-else>
        <div 
          v-for="day in weekDays" 
          :key="day"
          class="text-center font-semibold py-2 rounded-lg transition-colors duration-200 text-xs"
          style="color: var(--theme-text-secondary); background: var(--theme-bg-secondary);"
        >
          {{ day }}
        </div>
      </template>
    </div>

    <!-- Calendar Grid with Complete Skeleton Loading -->
    <div class="grid grid-cols-7 gap-0.5 lg:gap-1 mb-4" :key="`calendar-${calendarType}-${calendarKey}`">
      <template v-if="calendarLoading || calendarDays.length === 0">
        <div 
          v-for="n in 35" 
          :key="n" 
          class="aspect-square flex flex-col items-center justify-center rounded-lg min-h-[44px] relative"
        >
          <Skeleton height="44px" width="100%" class="rounded-lg"></Skeleton>
        </div>
      </template>
      <template v-else>
        <button
          v-for="day in calendarDays"
          :key="`${day.gregorian}-${day.hijri}-${calendarType}-${calendarKey}`"
          @click="selectDate(day)"
          class="calendar-day-button aspect-square flex flex-col items-center justify-center rounded-lg font-bold transition-all duration-300 text-xs min-h-[44px] relative group"
          :class="{
            'opacity-40': !day.isCurrentMonth,
            'ring-2 ring-offset-1 ring-offset-white dark:ring-offset-[#163f3f]': day.isToday,
            'hover:ring-1 hover:ring-gray-300 dark:hover:ring-surface-500': day.isCurrentMonth && !day.isToday,
            'calendar-today': day.isToday,
            'calendar-selected': selectedDate && selectedDate.date?.getTime() === day.date.getTime(),
            'calendar-current-month': day.isCurrentMonth
          }"
        >
          <!-- Primary date only (no secondary date) -->
          <span class="text-sm leading-none font-bold">
            {{ calendarType === 'gregorian' ? day.gregorian : day.hijri }}
          </span>
          
          <!-- Today indicator with animation -->
          <div 
            v-if="day.isToday" 
            class="absolute -top-1 -right-1 w-3 h-3 rounded-full animate-pulse"
            :style="`background: linear-gradient(135deg, #ef4444, #f87171); box-shadow: 0 0 8px rgba(239, 68, 68, 0.4);`"
          ></div>
          
          <!-- Hover effect overlay -->
          <div class="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-[0.14] transition-opacity duration-200 bg-[var(--p-primary-500)] dark:bg-[var(--p-primary-400)]"></div>
        </button>
      </template>
    </div>

    <!-- Calendar Footer with Loading -->
    <div class="pt-3 border-t" :style="`border-color: var(--footer-border);`">
      <div v-if="calendarLoading" class="flex justify-between items-center">
        <Skeleton height="14px" width="120px"></Skeleton>
        <Skeleton height="28px" width="60px" class="rounded-lg"></Skeleton>
      </div>
      
      <div v-else class="flex justify-between items-center text-xs" style="color: var(--theme-text-muted);">
        <span>{{ calendarType === 'gregorian' ? t('calendar_showing_gregorian') : t('calendar_showing_hijri') }}</span>
        <Button 
          :label="t('calendar_today_button')" 
          link 
          size="small"
          class="calendar-today-button !text-xs !px-3 !py-1.5 !rounded-lg"
          @click="goToToday"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import Button from 'primevue/button'
import Skeleton from 'primevue/skeleton'

const { t } = useI18n()

// Reactive state
const selectedDate = ref(null)
const currentMonth = ref('Sept 2025')
const calendarType = ref('gregorian') // 'gregorian' or 'hijri'
const calendarLoading = ref(false)
const currentMonthIndex = ref(new Date().getMonth())
const currentYear = ref(new Date().getFullYear())
const calendarKey = ref(0) // Force re-render when switching calendar types
const calendarDays = ref([]) // Store calendar days separately

// For Hijri calendar
const currentHijriMonth = ref(0)
const currentHijriYear = ref(1447)

// Calendar data
const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const gregorianMonths = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

const hijriMonths = [
  'Muharram', 'Safar', 'Rabi\' al-awwal', 'Rabi\' al-thani', 'Jumada al-awwal', 'Jumada al-thani',
  'Rajab', 'Sha\'ban', 'Ramadan', 'Shawwal', 'Dhu al-Qi\'dah', 'Dhu al-Hijjah'
]

// Hijri date conversion using accurate calculation
const toHijri = (date) => {
  try {
    // Accurate Hijri conversion algorithm
    const julianDay = gregorianToJulian(date.getFullYear(), date.getMonth() + 1, date.getDate())
    const hijriDate = julianToHijri(julianDay)
    return {
      year: hijriDate.year,
      month: hijriDate.month - 1, // Convert to 0-based index
      day: hijriDate.day
    }
  } catch (error) {
    console.warn('Hijri conversion error:', error)
    // Fallback to approximate calculation
    const hijriYear = Math.floor((date.getFullYear() - 622) * 1.030684)
    return {
      year: hijriYear + 1447, // Current Hijri year approximation
      month: date.getMonth(),
      day: date.getDate()
    }
  }
}

const fromHijri = (hijriYear, hijriMonth, hijriDay) => {
  try {
    const julianDay = hijriToJulian(hijriYear, hijriMonth + 1, hijriDay)
    return julianToGregorian(julianDay)
  } catch (error) {
    console.warn('Gregorian conversion error:', error)
    // Fallback
    const gregorianYear = Math.floor((hijriYear / 1.030684) + 622)
    return new Date(gregorianYear, hijriMonth, hijriDay)
  }
}

// Helper functions for accurate Hijri conversion
const gregorianToJulian = (year, month, day) => {
  if (month <= 2) {
    year -= 1
    month += 12
  }
  const a = Math.floor(year / 100)
  const b = 2 - a + Math.floor(a / 4)
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + b - 1524.5
}

const julianToHijri = (julianDay) => {
  const epoch = 1948439.5 // Hijri epoch in Julian days
  const days = Math.floor(julianDay - epoch)
  const years = Math.floor(days / 354.367)
  const remainingDays = days - Math.floor(years * 354.367)
  const months = Math.floor(remainingDays / 29.53)
  const day = Math.floor(remainingDays - Math.floor(months * 29.53)) + 1
  
  return {
    year: years + 1,
    month: months + 1,
    day: day
  }
}

const hijriToJulian = (year, month, day) => {
  const epoch = 1948439.5
  const totalDays = Math.floor((year - 1) * 354.367) + Math.floor((month - 1) * 29.53) + day - 1
  return epoch + totalDays
}

const julianToGregorian = (julianDay) => {
  const a = julianDay + 32044
  const b = Math.floor((4 * a + 3) / 146097)
  const c = a - Math.floor((146097 * b) / 4)
  const d = Math.floor((4 * c + 3) / 1461)
  const e = c - Math.floor((1461 * d) / 4)
  const m = Math.floor((5 * e + 2) / 153)
  
  const day = e - Math.floor((153 * m + 2) / 5) + 1
  const month = m + 3 - 12 * Math.floor(m / 10)
  const year = 100 * b + d - 4800 + Math.floor(m / 10)
  
  return new Date(year, month - 1, day)
}

// Get days in Hijri month (approximation)
const getDaysInHijriMonth = (year, month) => {
  // Hijri months alternate between 29 and 30 days, with some variations
  const baseDays = [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29]
  return baseDays[month - 1] || 29
}

// Method to generate calendar data
const generateCalendarData = async () => {
  if (calendarType.value === 'gregorian') {
    calendarDays.value = generateGregorianCalendar()
  } else {
    calendarDays.value = generateHijriCalendar()
  }
}

const generateGregorianCalendar = () => {
  const days = []
  const year = currentYear.value
  const month = currentMonthIndex.value
  
  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const daysInMonth = lastDay.getDate()
  const startingDayOfWeek = firstDay.getDay()
  
  // Add days from previous month
  const prevMonth = new Date(year, month - 1, 0)
  const daysInPrevMonth = prevMonth.getDate()
  
  // Get today's date for comparison
  const today = new Date()
  const todayDateString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  
  for (let i = startingDayOfWeek - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i
    const date = new Date(year, month - 1, day)
    const hijriDate = toHijri(date)
    const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    
    days.push({
      gregorian: day,
      hijri: hijriDate.day,
      isCurrentMonth: false,
      isToday: dateString === todayDateString,
      date: date
    })
  }
  
  // Add days from current month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day)
    const hijriDate = toHijri(date)
    const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    
    days.push({
      gregorian: day,
      hijri: hijriDate.day,
      isCurrentMonth: true,
      isToday: dateString === todayDateString,
      date: date
    })
  }
  
  // Add days from next month to complete the grid
  const totalCells = 35 // 5 weeks for complete calendar view
  const remainingCells = totalCells - days.length
  
  for (let day = 1; day <= remainingCells; day++) {
    const date = new Date(year, month + 1, day)
    const hijriDate = toHijri(date)
    const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    
    days.push({
      gregorian: day,
      hijri: hijriDate.day,
      isCurrentMonth: false,
      isToday: dateString === todayDateString,
      date: date
    })
  }
  
  return days.slice(0, 35) // Return 5 weeks
}

const generateHijriCalendar = () => {
  const days = []
  
  try {
    // Get today's date for comparison
    const today = new Date()
    const todayDateString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    
    // Get first day of Hijri month
    const firstDayGregorian = fromHijri(currentHijriYear.value, currentHijriMonth.value, 1)
    const startingDayOfWeek = firstDayGregorian.getDay()
    
    // Get days in current Hijri month
    const daysInMonth = getDaysInHijriMonth(currentHijriYear.value, currentHijriMonth.value + 1)
    
    // Add days from previous month
    const prevMonth = currentHijriMonth.value === 0 ? 11 : currentHijriMonth.value - 1
    const prevYear = currentHijriMonth.value === 0 ? currentHijriYear.value - 1 : currentHijriYear.value
    const daysInPrevMonth = getDaysInHijriMonth(prevYear, prevMonth + 1)
    
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const hijriDay = daysInPrevMonth - i
      const date = fromHijri(prevYear, prevMonth, hijriDay)
      const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
      
      days.push({
        gregorian: date.getDate(),
        hijri: hijriDay,
        isCurrentMonth: false,
        isToday: dateString === todayDateString,
        date: date
      })
    }
    
    // Add days from current month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = fromHijri(currentHijriYear.value, currentHijriMonth.value, day)
      const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
      
      days.push({
        gregorian: date.getDate(),
        hijri: day,
        isCurrentMonth: true,
        isToday: dateString === todayDateString,
        date: date
      })
    }
    
    // Add days from next month to complete the grid
    const totalCells = 35 // 5 weeks for complete calendar view
    const remainingCells = totalCells - days.length
    const nextMonth = currentHijriMonth.value === 11 ? 0 : currentHijriMonth.value + 1
    const nextYear = currentHijriMonth.value === 11 ? currentHijriYear.value + 1 : currentHijriYear.value
    
    for (let day = 1; day <= remainingCells; day++) {
      const date = fromHijri(nextYear, nextMonth, day)
      const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
      
      days.push({
        gregorian: date.getDate(),
        hijri: day,
        isCurrentMonth: false,
        isToday: dateString === todayDateString,
        date: date
      })
    }
    
    return days.slice(0, 35) // Return 5 weeks
  } catch (error) {
    console.warn('Hijri calendar generation error:', error)
    return generateGregorianCalendar() // Fallback to Gregorian
  }
}

// Update current month display
const updateMonthDisplay = () => {
  if (calendarType.value === 'gregorian') {
    currentMonth.value = `${gregorianMonths[currentMonthIndex.value]} ${currentYear.value}`
  } else {
    currentMonth.value = `${hijriMonths[currentHijriMonth.value]} ${currentHijriYear.value} AH`
  }
}

// Methods
const switchToGregorian = async () => {
  if (calendarType.value === 'gregorian' || calendarLoading.value) return
  
  calendarLoading.value = true
  
  // Clear calendar data first
  calendarDays.value = []
  
  await new Promise(resolve => setTimeout(resolve, 300))
  
  // Switch to Gregorian - always show current month
  const today = new Date()
  currentMonthIndex.value = today.getMonth()
  currentYear.value = today.getFullYear()
  calendarType.value = 'gregorian'
  
  // Force re-render and regenerate calendar
  calendarKey.value++
  updateMonthDisplay()
  
  // Generate new calendar data
  await generateCalendarData()
  
  calendarLoading.value = false
}

const switchToHijri = async () => {
  if (calendarType.value === 'hijri' || calendarLoading.value) return
  
  calendarLoading.value = true
  
  // Clear calendar data first
  calendarDays.value = []
  
  await new Promise(resolve => setTimeout(resolve, 300))
  
  // Switch to Hijri - always show current month
  const today = new Date()
  const hijriToday = toHijri(today)
  currentHijriMonth.value = hijriToday.month
  currentHijriYear.value = hijriToday.year
  calendarType.value = 'hijri'
  
  // Force re-render and regenerate calendar
  calendarKey.value++
  updateMonthDisplay()
  
  // Generate new calendar data
  await generateCalendarData()
  
  calendarLoading.value = false
}

const changeMonth = async (direction) => {
  calendarLoading.value = true
  
  // Clear calendar data first
  calendarDays.value = []
  
  // Simulate loading delay
  await new Promise(resolve => setTimeout(resolve, 200))
  
  if (calendarType.value === 'gregorian') {
    currentMonthIndex.value += direction
    
    if (currentMonthIndex.value > 11) {
      currentMonthIndex.value = 0
      currentYear.value += 1
    } else if (currentMonthIndex.value < 0) {
      currentMonthIndex.value = 11
      currentYear.value -= 1
    }
  } else {
    currentHijriMonth.value += direction
    
    if (currentHijriMonth.value > 11) {
      currentHijriMonth.value = 0
      currentHijriYear.value += 1
    } else if (currentHijriMonth.value < 0) {
      currentHijriMonth.value = 11
      currentHijriYear.value -= 1
    }
  }
  
  // Force re-render and update display
  calendarKey.value++
  updateMonthDisplay()
  
  // Generate new calendar data
  await generateCalendarData()
  
  calendarLoading.value = false
}

const selectDate = (day) => {
  selectedDate.value = day
}

const goToToday = async () => {
  calendarLoading.value = true
  
  // Clear calendar data first
  calendarDays.value = []
  
  const today = new Date()
  const hijriToday = toHijri(today)
  
  currentMonthIndex.value = today.getMonth()
  currentYear.value = today.getFullYear()
  currentHijriMonth.value = hijriToday.month
  currentHijriYear.value = hijriToday.year
  
  await new Promise(resolve => setTimeout(resolve, 200))
  
  // Force re-render and update display
  calendarKey.value++
  updateMonthDisplay()
  
  // Generate new calendar data
  await generateCalendarData()
  
  calendarLoading.value = false
}

// Initialize calendar
onMounted(async () => {
  const today = new Date()
  const hijriToday = toHijri(today)
  
  // Initialize Hijri calendar state
  currentHijriMonth.value = hijriToday.month
  currentHijriYear.value = hijriToday.year
  
  updateMonthDisplay()
  
  // Generate initial calendar data
  await generateCalendarData()
  
  // Set today as initially selected
  selectedDate.value = {
    gregorian: today.getDate(),
    hijri: hijriToday.day,
    isCurrentMonth: true,
    isToday: true,
    date: today
  }
})
</script>

<style scoped>
/* Calendar-specific styling */
.calendar-nav-button {
  background: var(--theme-bg-secondary) !important;
  border: 1px solid var(--theme-border-medium) !important;
  color: var(--theme-text-secondary) !important;
  transition: all 0.3s ease !important;
}

.calendar-nav-button:hover:not(:disabled) {
  background: var(--p-primary-600) !important;
  color: white !important;
  transform: scale(1.1) !important;
  box-shadow: 0 4px 12px var(--theme-card-shadow) !important;
}

.calendar-nav-button:disabled {
  opacity: 0.5 !important;
  cursor: not-allowed !important;
}

.calendar-day-button {
  background: var(--theme-calendar-day-bg);
  border: 1px solid var(--theme-border-light);
  color: var(--theme-text-primary);
  transition: all 0.3s ease;
}

.calendar-day-button:hover:not(.calendar-today):not(.calendar-selected) {
  background: var(--theme-calendar-day-hover-bg);
  box-shadow: 0 4px 12px var(--theme-card-shadow);
  transform: translateY(-1px);
}

.calendar-day-button.calendar-today {
  background: var(--p-primary-600) !important;
  color: white !important;
  box-shadow: 0 6px 20px var(--theme-calendar-today-shadow) !important;
  transform: scale(1.05) !important;
  border: 2px solid rgba(255, 255, 255, 0.3) !important;
  position: relative !important;
  z-index: 10 !important;
}

.calendar-day-button.calendar-today:hover {
  transform: scale(1.08) !important;
  box-shadow: 0 8px 25px var(--theme-calendar-today-shadow-hover) !important;
}

.calendar-day-button.calendar-today span {
  color: white !important;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.calendar-day-button.calendar-selected:not(.calendar-today) {
  background: var(--theme-calendar-selected-bg) !important;
  color: white !important;
  box-shadow: 0 4px 15px var(--theme-calendar-selected-shadow) !important;
  transform: scale(1.02) !important;
}

.calendar-day-button.calendar-current-month:not(.calendar-today):not(.calendar-selected) {
  background: var(--theme-calendar-day-bg);
  border: 1px solid var(--theme-border-light);
  color: var(--theme-text-primary);
}

.calendar-day-button:not(.calendar-current-month) {
  background: var(--theme-calendar-other-month-bg) !important;
  border: 1px solid var(--theme-border-medium) !important;
  color: var(--theme-text-muted) !important;
}

.calendar-day-button:not(.calendar-current-month):hover {
  background: var(--theme-calendar-other-month-hover-bg) !important;
}

.calendar-today-button {
  color: var(--p-primary-600) !important;
  transition: all 0.3s ease !important;
}

.calendar-today-button:hover {
  background: var(--theme-bg-hover) !important;
  box-shadow: 0 2px 8px var(--theme-card-shadow) !important;
}

@media (max-width: 768px) {
  .calendar-day-button {
    min-height: 40px;
  }
}
</style>
