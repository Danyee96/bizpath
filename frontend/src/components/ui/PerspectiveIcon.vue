<script setup>
import { computed } from 'vue'
import { Banknote, Users, Settings2, GraduationCap, Circle } from 'lucide-vue-next'

/** Matches {@link PERSPECTIVES} `value` */
const ICON_BY_VALUE = {
  Financial: Banknote,
  Customers: Users,
  'Internal Processes': Settings2,
  'Learning & Growth': GraduationCap,
}

const props = defineProps({
  perspectiveValue: { type: String, required: true },
  size: { type: Number, default: 14 },
  strokeWidth: { type: Number, default: 2 },
  color: { type: String, default: 'currentColor' },
})

const Cmp = computed(() => ICON_BY_VALUE[props.perspectiveValue] || Circle)
</script>

<template>
  <component
    :is="Cmp"
    class="perspective-icon shrink-0"
    :size="size"
    :stroke-width="strokeWidth"
    :style="{ color }"
    aria-hidden="true"
  />
</template>
