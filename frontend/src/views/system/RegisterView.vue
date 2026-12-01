<script setup>
import AppleLogo from '@/components/icons/AppleLogo.vue';
import GoogleLogo from '@/components/icons/GoogleLogo.vue';
import CustomersBadge from '@/components/landing/shared/CustomersBadge.vue';
import LandingInput from '@/components/landing/shared/LandingInput.vue';
import LandingPassword from '@/components/landing/shared/LandingPassword.vue';
import { ref } from 'vue';

const rememberMe = ref(false);
</script>

<template>
    <div>
        <CustomersBadge :show-label="false" />
        <h1 class="text-4xl md:text-5xl font-medium text-center mx-auto leading-[125%]">
            Join Our <br />
            Happy Customers
        </h1>
        <p class="text-lg text-surface-500 leading-6 mt-6 text-center max-w-md mx-auto">Welcome to Avolon, would you like to be one of our happy customers? Please enter your details</p>
        <form class="max-w-[35rem] mx-auto">
            <div class="space-y-4">
                <div class="mt-12 flex md:flex-row flex-col items-center gap-5">
                    <div class="w-full md:flex-1 p-2 rounded-full bg-surface-50 dark:bg-surface-950 border border-surface-200 dark:border-surface-800">
                        <button
                            class="px-4 py-2 flex items-center justify-center gap-2 w-full rounded-full bg-surface-0 dark:bg-surface-900 shadow-[0px_42px_12px_0px_rgba(0,0,0,0.00),_0px_27px_11px_0px_rgba(0,0,0,0.01),_0px_15px_9px_0px_rgba(0,0,0,0.02),_0px_7px_7px_0px_rgba(0,0,0,0.03),_0px_2px_4px_0px_rgba(0,0,0,0.04)]"
                        >
                            <GoogleLogo />
                            <span class="font-medium text-surface-700 dark:text-surface-300">Register with Google</span>
                        </button>
                    </div>
                    <div class="w-full md:flex-1 p-2 rounded-full bg-surface-50 dark:bg-surface-950 border border-surface-200 dark:border-surface-800">
                        <button
                            class="px-4 py-2 flex items-center justify-center gap-2 w-full rounded-full bg-surface-0 dark:bg-surface-900 shadow-[0px_42px_12px_0px_rgba(0,0,0,0.00),_0px_27px_11px_0px_rgba(0,0,0,0.01),_0px_15px_9px_0px_rgba(0,0,0,0.02),_0px_7px_7px_0px_rgba(0,0,0,0.03),_0px_2px_4px_0px_rgba(0,0,0,0.04)]"
                        >
                            <AppleLogo />
                            <span class="font-medium text-surface-700 dark:text-surface-300">Register with Apple</span>
                        </button>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <span class="h-px flex-1 bg-surface-200 dark:bg-surface-800" />
                    <span class="text-surface-400 dark:text-surface-600 font-medium text-sm">or</span>
                    <span class="h-px flex-1 bg-surface-200 dark:bg-surface-800" />
                </div>
                <LandingInput placeholder="Username" />
                <LandingInput placeholder="Email Address" />
                <LandingPassword placeholder="Password" />
            </div>
            <div class="space-y-8 mt-8">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <Checkbox v-model="rememberMe" binary />
                        <span class="font-medium">I have read the </span>
                        <span class="text-surface-500">Terms and Conditions</span>
                    </div>
                </div>
                <button class="landing-button-primary w-full">Register</button>
                <div class="text-surface-500 text-center leading-6">Already have an account? <a href="/auth/login" class="text-primary-active font-medium hover:opacity-75 transition-all">Login</a></div>
            </div>
        </form>
    </div>
</template>
