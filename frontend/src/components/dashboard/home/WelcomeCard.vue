<template>
  <div
    class="welcome-shell lg:col-span-8 flex items-center justify-between gap-4 rounded-2xl border animate-card-enter"
  >
    <div class="welcome-glow welcome-glow--one" aria-hidden="true" />
    <div class="welcome-glow welcome-glow--two" aria-hidden="true" />

    <div class="welcome-content min-w-0">
      <span class="welcome-eyebrow">
        <span class="welcome-eyebrow__dot" aria-hidden="true" />
        {{ props.periodLabel || '—' }}
      </span>
      <h2 class="welcome-title">
        {{ t('Welcome back') }}, <span class="welcome-name-accent">{{ props.userName }}</span>
      </h2>
      <p class="welcome-subtitle">
        {{ t('Welcome card strapline', { period: props.periodLabel || '—' }) }}
      </p>
    </div>

    <div class="welcome-badge shrink-0" aria-hidden="true">
      <i class="pi pi-home" />
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  userName: {
    type: String,
    default: '',
  },
  /** e.g. Q2 2026 — used in strapline */
  periodLabel: {
    type: String,
    default: '',
  },
})

</script>

<style scoped>
.animate-card-enter {
  animation: cardSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes cardSlideIn {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.welcome-shell {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 1.75rem 2rem;
  border-color: rgba(111, 206, 116, 0.3);
  background: linear-gradient(118deg, rgba(9, 43, 44, 0.98) 0%, rgba(18, 60, 63, 0.97) 52%, rgba(26, 79, 79, 0.95) 100%);
  box-shadow: 0 18px 42px -28px rgba(8, 47, 47, 0.75);
  transition: box-shadow 0.25s ease, border-color 0.25s ease;
}

.welcome-shell::after {
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 32px 32px;
  content: '';
  mask-image: linear-gradient(to right, transparent, black 60%);
}

.welcome-content {
  position: relative;
  z-index: 1;
}

.welcome-glow {
  position: absolute;
  z-index: -1;
  border-radius: 999px;
  pointer-events: none;
}

.welcome-glow--one {
  width: 16rem;
  height: 16rem;
  inset-inline-end: -4rem;
  top: -10rem;
  background: rgba(111, 206, 116, 0.18);
}

.welcome-glow--two {
  width: 9rem;
  height: 9rem;
  inset-inline-start: 36%;
  bottom: -7rem;
  background: rgba(143, 219, 143, 0.12);
}

.welcome-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.5rem;
  color: #bceabd;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.welcome-eyebrow__dot {
  width: 0.42rem;
  height: 0.42rem;
  border-radius: 999px;
  background: #6fce74;
  box-shadow: 0 0 0 4px rgba(111, 206, 116, 0.12);
}

.welcome-title {
  margin: 0 0 0.4rem;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.25;
  color: #ffffff;
}

.welcome-name-accent { color: #8fdb8f; }

.welcome-subtitle {
  margin: 0;
  max-width: 42rem;
  font-size: 0.92rem;
  font-weight: 400;
  line-height: 1.5;
  color: rgba(236, 253, 237, 0.68);
}

.welcome-badge {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3.25rem;
  height: 3.25rem;
  border-radius: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.1);
  color: #bceabd;
  font-size: 1.35rem;
  backdrop-filter: blur(10px);
}

@media (max-width: 640px) {
  .welcome-shell {
    padding: 1.25rem 1.25rem;
    flex-direction: column;
    align-items: flex-start;
  }
  .welcome-badge { display: none; }
  .welcome-title { font-size: 1.25rem; }
}

@media (prefers-reduced-motion: reduce) {
  .animate-card-enter {
    animation: none;
  }

  .welcome-glow { display: none; }
}
</style>
