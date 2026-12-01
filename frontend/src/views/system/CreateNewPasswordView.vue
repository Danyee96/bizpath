<script setup></script>

<template>
    <div>
        <h1 class="text-4xl md:text-5xl font-medium text-center mx-auto leading-[125%]">
            Create a <br />
            New Password
        </h1>
        <p class="text-lg text-surface-500 leading-6 mt-6 text-center mx-auto">Please enter your new password</p>
        <form class="max-w-[35rem] mx-auto">
            <div class="space-y-8 mt-8">
                <div class="space-y-4">
                    <LandingPassword placeholder="Password" />
                    <LandingPassword placeholder="Repeat Password" />
                </div>
                <div class="flex items-center gap-8">
                    <button class="landing-button-secondary flex-1">Cancel</button>
                    <button class="landing-button-primary flex-1">Change</button>
                </div>
                <div class="text-surface-500 text-center leading-6">A problem? <a href="/landing/contact" class="underline">Click here</a> and let us help you.</div>
            </div>
        </form>
    </div>
</template>
