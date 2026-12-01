<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useNotifications } from '@/utils/toast.js'
import { useAuthStore } from '@/stores/auth'
import { useLanguageStore } from '@/stores/language'
import { useDirection } from '@/composables/useDirection'
import { storeToRefs } from 'pinia'
import { useLayout } from '@/layout/common/composables/layout'
import bizpathLogo from '@/assets/images/logo/bizpath-logo-light.webp'

const router = useRouter()
const { t } = useI18n()
const toast = useNotifications()
const authStore = useAuthStore()
const languageStore = useLanguageStore()
const { layoutConfig, isDarkTheme } = useLayout()
const { isRtl } = useDirection()

const { currentLanguage } = storeToRefs(languageStore)
const { toggleLanguage } = languageStore

const oppositeLanguage = computed(() => currentLanguage.value === 'ar' ? 'EN' : 'AR')

const email = ref('')
const password = ref('')
const remember = ref(false)
const loading = computed(() => authStore.loading)

const emailTouched = ref(false)
const passwordTouched = ref(false)

const isEmailValid = computed(() => email.value && /\S+@\S+\.\S+/.test(email.value))
const isPasswordValid = computed(() => password.value && password.value.length >= 6)
const isFormValid = computed(() => isEmailValid.value && isPasswordValid.value)

const applyDarkClass = (dark) => {
  if (dark) {
    document.documentElement.classList.add('app-dark')
  } else {
    document.documentElement.classList.remove('app-dark')
  }
  localStorage.setItem('bizpath-dark-theme', String(dark))
}

const toggleDarkMode = () => {
  layoutConfig.darkTheme = !layoutConfig.darkTheme
  applyDarkClass(layoutConfig.darkTheme)
}

const mouseX = ref(0)
const mouseY = ref(0)

const onMouseMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  mouseX.value = ((e.clientX - rect.left) / rect.width - 0.5) * 2
  mouseY.value = ((e.clientY - rect.top) / rect.height - 0.5) * 2
}

const orbTransform = computed(() =>
  `translate(calc(-50% + ${mouseX.value * 20}px), calc(-50% + ${mouseY.value * 20}px))`
)

async function onSubmit() {
  emailTouched.value = true
  passwordTouched.value = true
  if (!isFormValid.value) {
    toast.warning(t('login_toast_incomplete_detail'), t('login_toast_incomplete_title'))
    return
  }
  try {
    await authStore.login({ email: email.value, password: password.value })
    toast.success(t('login_toast_welcome'), t('login_toast_success_title'))
    await nextTick()
    await new Promise(r => setTimeout(r, 100))
    sessionStorage.setItem('just_logged_in', '1')
    router.push('/')
  } catch (error) {
    toast.error(error.message || t('login_toast_incomplete_detail'), t('login_toast_failed_title'))
  }
}

function handleGoogle() {
  toast.info(t('login_oauth_google_detail'), t('login_oauth_google_title'))
}

function handleMicrosoft() {
  toast.info(t('login_oauth_ms_detail'), t('login_oauth_ms_title'))
}

onMounted(() => {
  languageStore.initializeLanguage()
  applyDarkClass(layoutConfig.darkTheme)
})
</script>

<template>
  <div class="login-root" :class="{ 'is-dark': isDarkTheme, 'login-root--rtl': isRtl }">

    <!-- ═══ LEFT — Form Panel ═══ -->
    <div class="login-left">
      <!-- Top controls -->
      <div class="login-controls">
        <button type="button" class="ctrl-btn ctrl-btn--pill" @click="toggleLanguage">{{ oppositeLanguage }}</button>
        <button type="button" class="ctrl-btn ctrl-btn--icon" @click="toggleDarkMode">
          <i :class="isDarkTheme ? 'pi pi-sun' : 'pi pi-moon'" />
        </button>
      </div>

      <!-- Form body -->
      <div class="login-form-body">
        <div class="login-heading">
          <h1>{{ t('login_title') }}</h1>
          <p>{{ t('login_subtitle') }}</p>
        </div>

        <form class="login-form" @submit.prevent="onSubmit">
          <!-- Email -->
          <div class="field">
            <label for="email">{{ t('Email') }}</label>
            <InputText
              id="email"
              v-model.trim="email"
              type="email"
              :placeholder="t('login_email_placeholder')"
              class="field-input"
              size="large"
              autocomplete="email"
              :invalid="emailTouched && !isEmailValid"
              @blur="emailTouched = true"
            />
            <small v-if="emailTouched && !isEmailValid" class="field-error">
              {{ t('login_email_invalid') }}
            </small>
          </div>

          <!-- Password -->
          <div class="field">
            <div class="field-label-row">
              <label for="password">{{ t('Password') }}</label>
              <router-link to="/auth/forgot-password" class="forgot-link">{{ t('login_forgot_password') }}</router-link>
            </div>
            <Password
              v-model="password"
              input-id="password"
              :feedback="false"
              toggle-mask
              class="field-input"
              size="large"
              input-class="w-full"
              :placeholder="t('login_password_placeholder')"
              autocomplete="current-password"
              :invalid="passwordTouched && !isPasswordValid"
              @blur="passwordTouched = true"
            />
            <small v-if="passwordTouched && !isPasswordValid" class="field-error">
              {{ t('login_password_invalid') }}
            </small>
          </div>

          <!-- Remember me -->
          <div class="remember-row">
            <Checkbox v-model="remember" binary input-id="remember" />
            <label for="remember">{{ t('login_remember') }}</label>
          </div>

          <!-- Login button -->
          <button type="submit" class="login-btn" :disabled="!isFormValid || loading">
            <span v-if="!loading">{{ t('login_button') }}</span>
            <span v-else class="btn-loading-dots">
              <span /><span /><span />
            </span>
          </button>
        </form>

        <!-- Divider -->
        <div class="oauth-divider">
          <span class="oauth-divider__line" />
          <span class="oauth-divider__text">{{ t('login_oauth_or') }}</span>
          <span class="oauth-divider__line" />
        </div>

        <!-- OAuth buttons -->
        <div class="oauth-grid">
          <button type="button" class="oauth-btn" @click="handleMicrosoft">
            <svg class="oauth-icon" viewBox="0 0 24 24">
              <path fill="#F25022" d="M12 12H2V2h10v10z"/>
              <path fill="#00A4EF" d="M22 12H12V2h10v10z"/>
              <path fill="#7FBA00" d="M12 22H2V12h10v10z"/>
              <path fill="#FFB900" d="M22 22H12V12h10v10z"/>
            </svg>
            {{ t('oauth_microsoft') }}
          </button>
          <button type="button" class="oauth-btn" @click="handleGoogle">
            <svg class="oauth-icon" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            {{ t('oauth_google') }}
          </button>
        </div>
      </div>
    </div>

    <!-- ═══ RIGHT — Brand Panel ═══ -->
    <div class="login-right" @mousemove="onMouseMove">
      <div class="glow-orb glow-orb--1" />
      <div class="glow-orb glow-orb--2" />
      <div class="glow-orb glow-orb--3" :style="{ transform: orbTransform }" />

      <div class="brand-content">
        <div class="brand-logo-wrap">
          <img :src="bizpathLogo" alt="BizPath" class="brand-logo">
          <div class="shine-bar" />
        </div>
      </div>
    </div>

  </div>
  <Toast />
</template>

<style scoped>
/* ... existing styles ... */
.login-root {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.login-root--rtl .login-controls {
  flex-direction: row-reverse;
}

.login-root--rtl .field-label-row {
  flex-direction: row-reverse;
}

.login-root--rtl .remember-row {
  flex-direction: row-reverse;
}

.is-dark .login-left {
  background: #0f1117;
}

.login-left {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  overflow-y: auto;
  position: relative;
  transition: background 0.3s;
}

.login-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 24px 40px;
}

.ctrl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e2e8f0;
  border-radius: 9999px;
  background: transparent;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  color: #374151;
  transition: all 0.2s;
}

.is-dark .ctrl-btn {
  border-color: rgba(255,255,255,0.15);
  color: rgba(255,255,255,0.75);
}

.ctrl-btn:hover {
  background: rgba(111, 206, 116,0.08);
  border-color: rgba(111, 206, 116,0.4);
  color: #6FCE74;
}

.ctrl-btn--pill { padding: 7px 16px; }
.ctrl-btn--icon { width: 34px; height: 34px; }

.login-form-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 20px 48px 48px;
  max-width: 480px;
  margin: 0 auto;
  width: 100%;
}

.login-heading h1 {
  font-size: 28px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 6px;
  letter-spacing: -0.3px;
  transition: color 0.3s;
}

.is-dark .login-heading h1 { color: #f1f5f9; }

.login-heading p {
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 32px;
}

.is-dark .login-heading p { color: #94a3b8; }

.login-form { display: flex; flex-direction: column; gap: 18px; }

.field { display: flex; flex-direction: column; gap: 6px; }

.field label {
  font-size: 13px;
  font-weight: 500;
  color: #374151;
}

.is-dark .field label { color: #cbd5e1; }

.field-input { width: 100%; }

.field-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.forgot-link {
  font-size: 12px;
  color: #6FCE74;
  text-decoration: none;
  transition: opacity 0.2s;
}
.forgot-link:hover { opacity: 0.7; text-decoration: underline; }

.field-error {
  font-size: 11px;
  color: #ef4444;
}

.remember-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: -4px;
}

.remember-row label {
  font-size: 13px;
  color: #6b7280;
  cursor: pointer;
}

.is-dark .remember-row label { color: #94a3b8; }

.login-btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.3px;
  cursor: pointer;
  transition: all 0.25s;
  margin-top: 4px;
  position: relative;
  overflow: hidden;
}

.login-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #8fdb8f 0%, #6FCE74 100%);
  opacity: 0;
  transition: opacity 0.25s;
}

.login-btn:hover:not(:disabled)::before { opacity: 1; }
.login-btn:active:not(:disabled) { transform: scale(0.99); }

.login-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.login-btn span { position: relative; z-index: 1; }

.btn-loading-dots {
  display: inline-flex;
  gap: 5px;
  align-items: center;
  position: relative;
  z-index: 1;
}
.btn-loading-dots span {
  width: 7px;
  height: 7px;
  background: #fff;
  border-radius: 50%;
  animation: dot-bounce 1.2s infinite ease-in-out both;
}
.btn-loading-dots span:nth-child(1) { animation-delay: -0.32s; }
.btn-loading-dots span:nth-child(2) { animation-delay: -0.16s; }
@keyframes dot-bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}

.oauth-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 24px 0 16px;
}
.oauth-divider__line {
  flex: 1;
  height: 1px;
  background: #e5e7eb;
}
.is-dark .oauth-divider__line { background: rgba(255,255,255,0.1); }
.oauth-divider__text {
  font-size: 12px;
  color: #9ca3af;
  white-space: nowrap;
}

.oauth-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }

.oauth-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 16px;
  border-radius: 9px;
  border: 1px solid #e5e7eb;
  background: #f9fafb;
  font-size: 13px;
  font-weight: 500;
  color: #374151;
  cursor: pointer;
  transition: all 0.2s;
}

.is-dark .oauth-btn {
  border-color: rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.04);
  color: rgba(255,255,255,0.75);
}

.oauth-btn:hover {
  background: rgba(111, 206, 116,0.06);
  border-color: rgba(111, 206, 116,0.35);
  color: #6FCE74;
}

.oauth-icon { width: 18px; height: 18px; flex-shrink: 0; }

.login-right {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: linear-gradient(145deg, #0a2325 0%, #0e2f31 40%, #1a4f4f 75%, #1a4f4f 100%);
}

.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  pointer-events: none;
}
.glow-orb--1 {
  width: 380px; height: 380px;
  background: rgba(111, 206, 116,0.22);
  top: -60px; right: -60px;
  animation: orb-drift 8s ease-in-out infinite alternate;
}
.glow-orb--2 {
  width: 280px; height: 280px;
  background: rgba(26, 79, 79,0.35);
  bottom: -40px; left: -40px;
  animation: orb-drift 10s ease-in-out infinite alternate-reverse;
}
.glow-orb--3 {
  width: 220px; height: 220px;
  background: rgba(111, 206, 116,0.18);
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  transition: transform 0.15s ease-out;
}
@keyframes orb-drift { from { transform: translate(0,0); } to { transform: translate(20px,30px); } }

.brand-content {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
}

.brand-logo-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.brand-logo {
  width: min(360px, 80%);
  height: auto;
  filter: drop-shadow(0 0 24px rgba(111, 206, 116, 0.45));
}

.shine-bar {
  position: relative;
  width: 140px;
  height: 2px;
  overflow: hidden;
  background: rgba(111, 206, 116,0.18);
  border-radius: 9999px;
}
.shine-bar::after {
  content: '';
  position: absolute;
  top: 0; left: -60%;
  width: 60%; height: 100%;
  background: linear-gradient(90deg, transparent, #6FCE74 40%, #ffffffcc 50%, #6FCE74 60%, transparent);
  animation: shine-sweep 2.4s ease-in-out infinite;
}
@keyframes shine-sweep { 0% { left: -60%; } 100% { left: 110%; } }

@media (max-width: 900px) {
  .login-root {
    grid-template-columns: 1fr;
  }
  .login-right {
    min-height: 200px;
  }
}
</style>
