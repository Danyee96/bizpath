<script setup>
import LandingPassword from '@/components/landing/shared/LandingPassword.vue';
</script>

<template>
    <div>
        <h1 class="text-4xl md:text-5xl font-medium text-center mx-auto leading-[125%]">Screen Locked</h1>
        <p class="text-lg text-surface-500 leading-6 mt-6 text-center mx-auto">Please enter your password</p>
        <form class="max-w-[35rem] mx-auto">
            <div class="space-y-8 mt-8">
                <LandingPassword placeholder="Password" />

                <button class="landing-button-primary w-full">Unlock</button>
                <div class="text-surface-500 text-center leading-6">A problem? <a href="/landing/contact" class="underline">Click here</a> and let us help you.</div>
            </div>
        </form>
    </div>
</template>
