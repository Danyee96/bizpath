<script setup>
import FeaturesExample from '@/components/landing/features/FeaturesExample.vue';
import FeaturesHero from '@/components/landing/features/FeaturesHero.vue';
import FeaturesSolutions from '@/components/landing/features/FeaturesSolutions.vue';
import FAQ from '@/components/landing/shared/FAQ.vue';
import Testimonials from '@/components/landing/shared/Testimonials.vue';
</script>

<template>
    <div>
        <FeaturesHero />
        <FeaturesSolutions />
        <FeaturesExample />
        <Testimonials />
        <FAQ />
    </div>
</template>
