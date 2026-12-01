<script setup>
import LandingInput from '@/components/landing/shared/LandingInput.vue';
</script>

<template>
    <div>
        <h1 class="text-4xl md:text-5xl font-medium text-center mx-auto leading-[125%]">
            Forgot <br />
            Password
        </h1>
        <p class="text-lg text-surface-500 leading-6 mt-6 text-center mx-auto">Enter your email to reset your password</p>
        <form class="max-w-[35rem] mx-auto">
            <div class="space-y-8 mt-8">
                <LandingInput placeholder="Email Address" />

                <div class="flex items-center gap-8">
                    <button class="landing-button-secondary flex-1">Cancel</button>
                    <button class="landing-button-primary flex-1">Submit</button>
                </div>
                <div class="text-surface-500 text-center leading-6">Not registered? <a href="/auth/register" class="text-primary-active font-medium hover:opacity-75 transition-all">Create an Account</a></div>
            </div>
        </form>
    </div>
</template>
