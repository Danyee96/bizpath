<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useScrollAnimation } from '@/composables/useScrollAnimation';

const router = useRouter();
const { fadeInUp, scaleIn, staggerIn, animateCounter } = useScrollAnimation();

const goToRegister = () => {
    router.push('/auth/register');
};

const contactSales = () => {
    router.push('/landing/contact');
};

onMounted(() => {
    // Small delay to ensure DOM is fully loaded
    setTimeout(() => {
        // Animate pricing components with proper sequence
        fadeInUp('.pricing-header', { duration: 0.8, delay: 0.1 });
        fadeInUp('.pricing-toggle', { duration: 0.8, delay: 0.2 });
        staggerIn(['.pricing-card'], { duration: 0.8, delay: 0.4, stagger: 0.15 });
        
        // Animate price numbers with counter effect
        setTimeout(() => {
            const priceElements = document.querySelectorAll('.price-number');
            priceElements.forEach((el, index) => {
                animateCounter(el, { delay: 0.2 + (index * 0.15), duration: 1.5 });
            });
        }, 800);
    }, 100);
});

const pricingButtons = ref([
    {
        label: 'Monthly',
        value: 'monthly'
    },
    {
        label: 'Yearly',
        value: 'yearly'
    }
]);
const pricingPlans = ref([
    {
        name: 'Basic',
        price: {
            monthly: '24_',
            yearly: '380'
        },
        description: 'Get started with essential tools to boost your productivity.',
        features: ['Simple Budget Management', 'Fund Transfers', 'Limited Support']
    },
    {
        name: 'Pro',
        price: {
            monthly: '64_',
            yearly: '620'
        },
        description: 'Unlock advanced features designed for growing businesses.',
        features: ['Simple Budget Management', 'Fund Transfers', 'Limited Support', 'Real-Time Alerts']
    },
    {
        name: 'Premium',
        price: {
            monthly: '96_',
            yearly: '860'
        },
        description: 'Access the full suite of features for maximum efficiency and control.',
        features: ['Simple Budget Management', 'Fund Transfers', 'All Pro Features', 'Higher Transaction Limits', 'Advanced Investment Tools', 'Rewards Program']
    }
]);
const selectedPricingButton = ref(pricingButtons.value[0]);

const getDigits = (price) => {
    return price.toString().split('');
};

const isDigit = (digit) => {
    return digit !== '_';
};
</script>
<template>
    <SurfaceLine class="top-16 -left-36 2xl:left-0 md:w-[32vw]" />
    <SurfaceLine class="top-16 -right-36 2xl:right-0 md:w-[32vw] scale-x-[-1]" />
    <SurfaceLine class="-top-14 -left-20 2xl:left-0 md:w-[44vw] scale-y-[-1]" />
    <SurfaceLine class="-top-14 -right-20 2xl:right-0 md:w-[44vw] scale-x-[-1] scale-y-[-1]" />
    <div class="landing-container pt-56 pb-24">
        <div class="pricing-header">
            <CustomersBadge />
            <h1 class="text-4xl md:text-5xl lg:text-7xl font-medium text-center mx-auto !leading-[125%]" style="color: var(--theme-text-primary);">
                Get a plan and<br />
                increase your efficiency
            </h1>
            <p class="mt-6 text-center mx-auto text-base md:text-lg max-w-md md:max-w-2xl" style="color: var(--theme-text-secondary);">Optimize your workflow and boost productivity by choosing the right plan tailored to your business needs.</p>
        </div>
        <div class="pricing-toggle mt-8 w-fit mx-auto flex items-center gap-1 p-1 rounded-full border" style="background-color: var(--theme-card-bg); border-color: var(--theme-card-border);">
            <button
                v-for="button in pricingButtons"
                :key="button.value"
                @click="selectedPricingButton = button"
                class="px-6 py-3 rounded-full font-medium transition-all min-w-24 text-sm"
                :class="[selectedPricingButton.value === button.value ? 'landing-button-primary' : '']"
                :style="selectedPricingButton.value !== button.value ? 'color: var(--theme-text-secondary);' : ''"
            >
                {{ button.label }}
                <span v-if="button.value === 'yearly'" class="ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold">Save 20%</span>
            </button>
        </div>
        <div class="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <template v-for="(plan, planIndex) in pricingPlans" :key="plan.name">
                <div class="pricing-card relative group">
                    <!-- Popular Badge for Pro Plan -->
                    <div v-if="plan.name === 'Pro'" class="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                        <span class="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                            Most Popular
                        </span>
                    </div>
                    
                    <!-- Pricing Card -->
                    <div 
                        class="relative h-full p-8 rounded-2xl border transition-all duration-300 group-hover:shadow-xl group-hover:scale-105"
                        :class="[
                            plan.name === 'Pro' ? 'border-green-200 bg-gradient-to-br from-green-50 to-white dark:from-green-900/20 dark:to-surface-900 shadow-lg scale-105' : ''
                        ]"
                        style="background-color: var(--theme-card-bg); border-color: var(--theme-card-border);"
                    >
                        <!-- Plan Header -->
                        <div class="text-center mb-8">
                            <h3 class="text-2xl font-bold mb-2" style="color: var(--theme-text-primary);">{{ plan.name }}</h3>
                            <p class="text-sm mb-6" style="color: var(--theme-text-secondary);">{{ plan.description }}</p>
                            
                            <!-- Price Display -->
                            <div class="relative h-20 flex items-center justify-center mb-4">
                                <div class="text-5xl font-bold flex items-baseline" style="color: var(--theme-text-primary);">
                                    <span class="text-2xl mr-1">$</span>
                                    <template v-for="(digit, index) in getDigits(plan.price[selectedPricingButton.value])" :key="index">
                                        <Transition name="price" :style="{ transitionDelay: `${index * 50}ms` }" mode="out-in">
                                            <span v-if="isDigit(digit)" :key="`${selectedPricingButton.value}-${digit}`" class="tabular-nums">{{ digit }}</span>
                                            <span v-else :key="`${selectedPricingButton.value}-${0}`" class="opacity-0 tabular-nums">0</span>
                                        </Transition>
                                    </template>
                                    <span class="text-lg font-normal ml-1" style="color: var(--theme-text-secondary);">
                                        /{{ selectedPricingButton.value === 'monthly' ? 'month' : 'year' }}
                                    </span>
                                </div>
                            </div>
                            
                            <!-- CTA Button -->
                            <button 
                                @click="plan.name === 'Premium' ? contactSales() : goToRegister()"
                                class="w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 mb-6"
                                :class="[
                                    plan.name === 'Pro' 
                                        ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl' 
                                        : 'landing-button-secondary hover:shadow-lg'
                                ]"
                            >
                                {{ plan.name === 'Premium' ? 'Contact Sales' : 'Get Started' }}
                            </button>
                        </div>
                        
                        <!-- Features List -->
                        <div class="space-y-4">
                            <h4 class="font-semibold text-sm uppercase tracking-wide mb-4" style="color: var(--theme-text-secondary);">
                                What's included:
                            </h4>
                            <ul class="space-y-3">
                                <li v-for="feature in plan.features" :key="feature" class="flex items-start gap-3">
                                    <div class="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center mt-0.5">
                                        <i class="pi pi-check text-green-600 dark:text-green-400 text-xs"></i>
                                    </div>
                                    <span class="text-sm leading-relaxed" style="color: var(--theme-text-primary);">{{ feature }}</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </template>
        </div>
        
        <!-- Enterprise Section -->
        <div class="mt-16 text-center">
            <div class="max-w-2xl mx-auto p-8 rounded-2xl border" style="background-color: var(--theme-card-bg); border-color: var(--theme-card-border);">
                <h3 class="text-2xl font-bold mb-4" style="color: var(--theme-text-primary);">Need something more?</h3>
                <p class="mb-6" style="color: var(--theme-text-secondary);">
                    Looking for custom solutions, enterprise features, or volume discounts? Let's talk about your specific needs.
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <button class="landing-button-secondary px-6 py-3">
                        <i class="pi pi-phone mr-2"></i>
                        Schedule a Call
                    </button>
                    <button class="landing-button-primary px-6 py-3">
                        <i class="pi pi-envelope mr-2"></i>
                        Contact Sales
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.price-enter-active,
.price-leave-active {
    transition: all 0.25s ease;
}

.price-enter-from {
    opacity: 0;
    transform: translateY(24px);
}

.price-leave-to {
    opacity: 0;
    transform: translateY(-24px);
}
</style>
