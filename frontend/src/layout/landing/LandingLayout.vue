<script setup>
import Footer from '@/components/landing/shared/Footer.vue';
import LandingConfigButton from '@/components/landing/shared/LandingConfigButton.vue';
import Navbar from '@/components/landing/shared/Navbar.vue';
import AppConfig from '@/layout/common/AppConfig.vue';
</script>

<template>
    <div class="w-full min-h-screen overflow-hidden" style="background-color: var(--theme-bg-primary);">
        <Navbar />
        <router-view />
        <Footer />
        <LandingConfigButton />
        <AppConfig location="landing" />
    </div>
</template>
