<script setup></script>

<template>
    <div>
        <h1 class="text-5xl font-medium text-center mx-auto leading-[125%]">Verification</h1>
        <p class="text-lg text-surface-500 leading-6 mt-6 text-center mx-auto">We have send code to you email: <span class="font-medium text-primary-active">ava******lon@gmail.com</span></p>
        <form class="max-w-[35rem] mx-auto">
            <div class="space-y-8 mt-8">
                <LandingPassword placeholder="Password" />

                <div class="flex items-center gap-8">
                    <button class="landing-button-secondary w-full">Cancel</button>
                    <button class="landing-button-primary w-full">Verify</button>
                </div>
                <div class="text-surface-500 text-center leading-6">Already have an account? <a href="/auth/login" class="text-primary-active font-medium hover:opacity-75 transition-all">Login</a></div>
            </div>
        </form>
    </div>
</template>
