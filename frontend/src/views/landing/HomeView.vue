<script setup>
import HomeFeatures from '@/components/landing/home/HomeFeatures.vue';
import HomeHero from '@/components/landing/home/HomeHero.vue';
import HomeSolutions from '@/components/landing/home/HomeSolutions.vue';
import CTA from '@/components/landing/shared/CTA.vue';
import FAQ from '@/components/landing/shared/FAQ.vue';
import Testimonials from '@/components/landing/shared/Testimonials.vue';
</script>

<template>
    <div>
        <HomeHero />
        <HomeSolutions />
        <HomeFeatures />
        <Testimonials />
        <CTA />
        <FAQ />
    </div>
</template>
