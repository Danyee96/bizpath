<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useScrollAnimation } from '@/composables/useScrollAnimation';
import SurfaceLine from '@/components/icons/SurfaceLine.vue';
import AnimatedBorder from '../shared/AnimatedBorder.vue';
import CustomersBadge from '../shared/CustomersBadge.vue';
import CustomersGrid from '../shared/CustomersGrid.vue';

const router = useRouter();
const isVideoModalOpen = ref(false);
const { fadeInUp, staggerIn, scaleIn } = useScrollAnimation();

const openVideoModal = () => {
    isVideoModalOpen.value = true;
};

const closeVideoModal = () => {
    isVideoModalOpen.value = false;
};

const goToRegister = () => {
    router.push('/auth/register');
};

onMounted(() => {
    // Small delay to ensure DOM is fully loaded
    setTimeout(() => {
        // Animate hero elements with proper sequence
        if (document.querySelector('.hero-badge')) {
            fadeInUp('.hero-badge', { preset: 'text', delay: 0.2 });
        }
        if (document.querySelector('.hero-title')) {
            fadeInUp('.hero-title', { preset: 'hero', delay: 0.4 });
        }
        if (document.querySelector('.hero-description')) {
            fadeInUp('.hero-description', { preset: 'text', delay: 0.6 });
        }
        
        // Animate buttons separately to ensure they show
        if (document.querySelector('.hero-cta-primary')) {
            fadeInUp('.hero-cta-primary', { preset: 'button', delay: 0.8 });
        }
        if (document.querySelector('.hero-cta-secondary')) {
            fadeInUp('.hero-cta-secondary', { preset: 'button', delay: 0.95 });
        }
        
        if (document.querySelector('.hero-trust')) {
            fadeInUp('.hero-trust', { preset: 'text', delay: 1.2 });
        }
        if (document.querySelector('.hero-dashboard')) {
            scaleIn('.hero-dashboard', { preset: 'card', delay: 1.4, scale: 0.9 });
        }
        if (document.querySelector('.hero-customers')) {
            fadeInUp('.hero-customers', { preset: 'card', delay: 1.6 });
        }
    }, 200);
});
</script>
<template>
    <div class="landing-hero pt-56 md:pb-24">
        <SurfaceLine class="top-16 -left-36 2xl:left-0 md:w-[36vw]" />
        <SurfaceLine class="top-16 -right-36 2xl:right-0 md:w-[36vw] scale-x-[-1]" />
        <SurfaceLine class="-top-14 -left-20 2xl:left-0 md:w-[44vw] scale-y-[-1]" />
        <SurfaceLine class="-top-14 -right-20 2xl:right-0 md:w-[44vw] scale-x-[-1] scale-y-[-1]" />
        <SurfaceLine class="top-[410px] -left-36 2xl:left-0 md:w-[48vw] scale-y-[0.5]" />
        <SurfaceLine class="top-[410px] -right-36 2xl:right-0 md:w-[48vw] scale-y-[0.5] scale-x-[-1]" />
        
        <div class="landing-container">
            <div class="landing-hero-content">
                <div class="hero-badge">
                    <CustomersBadge />
                </div>
                
                <!-- Enhanced Hero Title with Gradient -->
                <h1 class="hero-title landing-hero-title">
                    <span style="color: var(--theme-text-primary);">Boost Efficiency</span><br />
                    <span class="landing-gradient-text">
                        Simplify, Smarter, Faster
                    </span>
                </h1>
                
                <p class="hero-description landing-hero-description" style="color: var(--theme-text-secondary);">
                    Optimize your operations and streamline workflows effortlessly with our SaaS solutions, designed to enhance productivity and simplify your daily business processes.
                </p>
                
                <!-- Enhanced CTA Buttons -->
                <div class="hero-actions landing-hero-actions">
                    <button @click="goToRegister" class="hero-cta-primary" style="
                        display: inline-flex !important;
                        align-items: center !important;
                        gap: 0.5rem !important;
                        padding: 16px 32px !important;
                        background: linear-gradient(135deg, #22c55e, #16a34a) !important;
                        color: white !important;
                        border: none !important;
                        border-radius: 8px !important;
                        font-weight: 600 !important;
                        font-size: 18px !important;
                        cursor: pointer !important;
                        box-shadow: 0 4px 15px rgba(34, 197, 94, 0.25) !important;
                        transition: all 0.3s ease !important;
                        opacity: 1 !important;
                    ">
                        <i class="pi pi-rocket"></i>
                        Get Started Free
                    </button>
                    <button @click="openVideoModal" class="hero-cta-secondary" style="
                        display: inline-flex !important;
                        align-items: center !important;
                        gap: 0.5rem !important;
                        padding: 16px 32px !important;
                        background: transparent !important;
                        color: var(--theme-text-primary, #1f2937) !important;
                        border: 2px solid #22c55e !important;
                        border-radius: 8px !important;
                        font-weight: 600 !important;
                        font-size: 18px !important;
                        cursor: pointer !important;
                        transition: all 0.3s ease !important;
                        opacity: 1 !important;
                    ">
                        <i class="pi pi-play-circle"></i>
                        Watch Demo
                    </button>
                </div>
                
                <!-- Trust Indicators -->
                <div class="hero-trust landing-trust">
                    <p class="landing-trust-text">Trusted by 10,000+ businesses worldwide</p>
                    <div class="landing-trust-rating">
                        <i class="pi pi-star-fill"></i>
                        <i class="pi pi-star-fill"></i>
                        <i class="pi pi-star-fill"></i>
                        <i class="pi pi-star-fill"></i>
                        <i class="pi pi-star-fill"></i>
                        <span class="ml-2 text-sm font-semibold" style="color: var(--theme-text-primary);">4.9/5 from 2,500+ reviews</span>
                    </div>
                </div>
                
                <!-- Enhanced Dashboard Preview -->
                <div class="hero-dashboard mt-16">
                    <div class="relative mx-auto max-w-6xl">
                        <!-- Background Gradient -->
                        <div class="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-3xl blur-3xl"></div>
                        
                        <!-- Main Dashboard Container -->
                        <div class="relative rounded-3xl p-1 landing-card-glass">
                            <AnimatedBorder />
                            <div class="rounded-2xl overflow-hidden" style="background-color: var(--theme-card-bg);">
                                <img
                                    class="block dark:hidden w-full h-full object-cover landing-brand-shadow-lg"
                                    src="/demo/images/landing/home-hero-dashboard.png"
                                    alt="Hero Dashboard Preview"
                                />
                                <img
                                    class="dark:block hidden w-full h-full object-cover landing-brand-shadow-lg"
                                    src="/demo/images/landing/home-hero-dashboard-dark.png"
                                    alt="Hero Dashboard Preview"
                                />
                            </div>
                        </div>
                        
                        <!-- Floating Elements -->
                        <div class="absolute -top-8 -left-8 w-16 h-16 bg-green-500 rounded-full opacity-20 blur-xl animate-pulse"></div>
                        <div class="absolute -bottom-8 -right-8 w-20 h-20 bg-green-500 rounded-full opacity-20 blur-xl animate-pulse" style="animation-delay: 1s;"></div>
                    </div>
                </div>
                
                <div class="hero-customers mt-20">
                    <CustomersGrid />
                </div>
            </div>
        </div>
        
        <!-- Video Modal -->
        <Teleport to="body">
            <div 
                v-if="isVideoModalOpen" 
                class="fixed inset-0 z-[9999] flex items-center justify-center p-4"
                style="background: rgba(0, 0, 0, 0.8); backdrop-filter: blur(5px);"
                @click="closeVideoModal"
            >
                <div 
                    class="relative max-w-4xl w-full aspect-video rounded-2xl overflow-hidden shadow-2xl"
                    @click.stop
                >
                    <!-- Close Button -->
                    <button 
                        @click="closeVideoModal"
                        class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center transition-all duration-300 hover:bg-black/70 hover:scale-110"
                    >
                        <i class="pi pi-times text-lg"></i>
                    </button>
                    
                    <!-- YouTube Video Embed -->
                    <iframe
                        src="https://www.youtube.com/embed/w2GcKHjqj1c?autoplay=1&rel=0&modestbranding=1"
                        title="Product Demo Video"
                        class="w-full h-full"
                        frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowfullscreen
                    ></iframe>
                </div>
            </div>
        </Teleport>
    </div>
</template>
