<template>
  <div 
    v-if="isRtl" 
    class="flex items-center gap-1 px-2 py-1 bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300 rounded-md text-xs border border-primary-200 dark:border-primary-800"
    title="RTL Mode Active - صفحة بالعربية"
  >
    <i class="pi pi-language text-xs"></i>
    <span class="hidden sm:inline">RTL</span>
  </div>
</template>

<script setup>
import { useDirection } from '@/composables/useDirection'

const { isRtl } = useDirection()
</script>