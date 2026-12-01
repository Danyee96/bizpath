<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useScrollAnimation } from '@/composables/useScrollAnimation';
import SurfaceLine from '@/components/icons/SurfaceLine.vue';
import AnimatedBorder from '../shared/AnimatedBorder.vue';

const router = useRouter();
const { animateSectionContent, fadeInLeft, fadeInRight, staggerIn } = useScrollAnimation();

const goToRegister = () => {
    router.push('/auth/register');
};

onMounted(() => {
    // Use standardized section animation
    animateSectionContent('.feature-section-1');
    animateSectionContent('.feature-section-2');
    
    // Animate feature content with specific targeting
    setTimeout(() => {
        fadeInLeft('.feature-content-left', { preset: 'card', delay: 0.1 });
        fadeInRight('.feature-image-right', { preset: 'card', delay: 0.2 });
        fadeInRight('.feature-content-right', { preset: 'card', delay: 0.1 });
        fadeInLeft('.feature-image-left', { preset: 'card', delay: 0.2 });
        
        // Don't animate list items since they should be immediately visible
        // staggerIn('.feature-list li', { preset: 'text', stagger: 0.1, delay: 0.3 });
        
        // Don't animate buttons - they now have inline styles for immediate visibility
        // staggerIn('.feature-buttons button', { preset: 'button', stagger: 0.15, delay: 0.5 });
    }, 100);
});
</script>
<template>
    <div class="landing-section-lg landing-space-y-8">
        <div class="feature-section-1 relative">
            <SurfaceLine class="-top-80 -left-52 2xl:left-0 md:w-[28vw] scale-y-[-1]" />
            <SurfaceLine class="top-[240px] -right-32 2xl:right-0 md:w-[28vw] scale-x-[-1] scale-y-[-1]" />
            <div class="landing-container">
                <div class="landing-grid landing-grid-2 landing-grid-gap-lg items-center">
                    <div class="feature-content-left">
                        <h2 class="landing-title" style="color: var(--theme-text-primary);">Global Transfer</h2>
                        <p class="landing-description" style="color: var(--theme-text-secondary);">Seamlessly transfer funds across borders with ease, ensuring your money reaches its destination securely and quickly.</p>
                        <ul class="feature-list space-y-3 list-disc list-inside ml-4" style="color: var(--theme-text-secondary); opacity: 1 !important;">
                            <li style="opacity: 1 !important; position: relative; z-index: 5;">Low-cost international transfers.</li>
                            <li style="opacity: 1 !important; position: relative; z-index: 5;">Instant cross-border transaction tracking.</li>
                            <li style="opacity: 1 !important; position: relative; z-index: 5;">Secure and reliable global money transfers.</li>
                        </ul>
                        
                        <!-- Buttons with forced visibility -->
                        <div class="mt-8 mb-4" style="display: flex !important; align-items: center !important; gap: 16px !important; flex-wrap: wrap !important; position: relative !important; z-index: 999 !important;">
                            <button 
                                @click="goToRegister" 
                                style="
                                    display: inline-flex !important;
                                    align-items: center !important;
                                    gap: 0.5rem !important;
                                    padding: 12px 24px !important;
                                    background: linear-gradient(135deg, #22c55e, #16a34a) !important;
                                    color: white !important;
                                    border: none !important;
                                    border-radius: 8px !important;
                                    font-weight: 600 !important;
                                    font-size: 16px !important;
                                    cursor: pointer !important;
                                    box-shadow: 0 4px 15px rgba(34, 197, 94, 0.25) !important;
                                    transition: all 0.3s ease !important;
                                    position: relative !important;
                                    z-index: 1000 !important;
                                    opacity: 1 !important;
                                    visibility: visible !important;
                                "
                                onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(34, 197, 94, 0.35)'"
                                onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 15px rgba(34, 197, 94, 0.25)'"
                            >
                                <i class="pi pi-rocket"></i>
                                Get Started
                            </button>
                            
                            <button 
                                style="
                                    display: inline-flex !important;
                                    align-items: center !important;
                                    gap: 0.5rem !important;
                                    padding: 12px 24px !important;
                                    background: transparent !important;
                                    color: var(--theme-text-primary, #1f2937) !important;
                                    border: 2px solid #22c55e !important;
                                    border-radius: 8px !important;
                                    font-weight: 600 !important;
                                    font-size: 16px !important;
                                    cursor: pointer !important;
                                    transition: all 0.3s ease !important;
                                    position: relative !important;
                                    z-index: 1000 !important;
                                    opacity: 1 !important;
                                    visibility: visible !important;
                                "
                                onmouseover="this.style.background='#22c55e'; this.style.color='white'; this.style.transform='translateY(-2px)'"
                                onmouseout="this.style.background='transparent'; this.style.color='var(--theme-text-primary, #1f2937)'; this.style.transform='translateY(0)'"
                            >
                                <i class="pi pi-send"></i>
                                Discover Transfer
                            </button>
                        </div>
                    </div>
                    <div class="feature-image-right">
                        <div class="landing-card-glass max-w-md mx-auto">
                            <AnimatedBorder />
                            <img
                                class="block dark:hidden rounded-2xl w-full max-w-sm mx-auto landing-brand-shadow-lg"
                                src="/demo/images/landing/global-transfer-widget.png"
                                alt="Global Transfer Widget"
                            />
                            <img
                                class="dark:block hidden rounded-2xl w-full max-w-sm mx-auto landing-brand-shadow-lg"
                                src="/demo/images/landing/global-transfer-widget-dark.png"
                                alt="Global Transfer Widget"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="landing-section-lg landing-space-y-8">
            <div class="landing-container">
                <div class="landing-grid landing-grid-2 landing-grid-gap-lg items-center">
                    <div class="feature-image-left order-1 md:order-none">
                        <div class="landing-card-glass max-w-md mx-auto">
                            <AnimatedBorder />
                            <img
                                class="block dark:hidden rounded-2xl w-full max-w-sm mx-auto landing-brand-shadow-lg"
                                src="/demo/images/landing/credit-score-widget.png"
                                alt="Credit Score Widget"
                            />
                            <img
                                class="dark:block hidden rounded-2xl w-full max-w-sm mx-auto landing-brand-shadow-lg"
                                src="/demo/images/landing/credit-score-widget-dark.png"
                                alt="Credit Score Widget"
                            />
                        </div>
                    </div>
                    <div class="feature-content-right order-2 md:order-none">
                        <h2 class="landing-title" style="color: var(--theme-text-primary);">Credit Score</h2>
                        <p class="landing-description" style="color: var(--theme-text-secondary);">Stay informed about your credit health and take control of your financial future with real-time updates and insights.</p>
                        <ul class="feature-list space-y-3 list-disc list-inside ml-4" style="color: var(--theme-text-secondary); opacity: 1 !important;">
                            <li style="opacity: 1 !important; position: relative; z-index: 5;">Track your credit score in real-time.</li>
                            <li style="opacity: 1 !important; position: relative; z-index: 5;">Get personalized tips to improve your score.</li>
                            <li style="opacity: 1 !important; position: relative; z-index: 5;">Protect your financial future with regular updates.</li>
                        </ul>
                        
                        <!-- Button with forced visibility -->
                        <div class="mt-8 mb-4" style="display: block !important; position: relative !important; z-index: 999 !important;">
                            <button 
                                @click="goToRegister" 
                                style="
                                    display: inline-flex !important;
                                    align-items: center !important;
                                    gap: 0.5rem !important;
                                    padding: 12px 24px !important;
                                    background: linear-gradient(135deg, #22c55e, #16a34a) !important;
                                    color: white !important;
                                    border: none !important;
                                    border-radius: 8px !important;
                                    font-weight: 600 !important;
                                    font-size: 16px !important;
                                    cursor: pointer !important;
                                    box-shadow: 0 4px 15px rgba(34, 197, 94, 0.25) !important;
                                    transition: all 0.3s ease !important;
                                    position: relative !important;
                                    z-index: 1000 !important;
                                    opacity: 1 !important;
                                    visibility: visible !important;
                                "
                                onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(34, 197, 94, 0.35)'"
                                onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 15px rgba(34, 197, 94, 0.25)'"
                            >
                                <i class="pi pi-rocket"></i>
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="relativein ">
            <SurfaceLine class="-top-60 -left-32 2xl:left-0 md:w-[44vw] scale-y-[-1]" />
            <SurfaceLine class="-top-60 -right-32 2xl:right-0 md:w-[44vw] scale-x-[-1] scale-y-[-1]" />
            <div class="landing-container">
                <h2 class="text-3xl md:text-5xl font-medium text-center mx-auto leading-[125%]" style="color: var(--theme-text-primary);">
                    Convert More<br />
                    Visitors into Customers
                </h2>
                <p class="text-base md:text-lg text-center mx-auto max-w-md md:max-w-xl mt-6" style="color: var(--theme-text-secondary);">Our real-time insights help you understand user journeys, allowing you to fine-tune your strategies for maximum impact.</p>
                <div class="px-2">
                    <div class="mt-12 max-w-[55rem] mx-auto rounded-3xl relative" style="background-color: var(--theme-card-bg); border: 1px solid var(--theme-card-border);">
                        <AnimatedBorder />
                        <img
                            class="block dark:hidden rounded-2xl w-full h-auto shadow-[0px_129.205px_36.493px_0px_rgba(44,54,87,0.00),_0px_82.849px_33.534px_0px_rgba(44,54,87,0.01),_0px_46.356px_27.616px_0px_rgba(44,54,87,0.05),_0px_20.712px_20.712px_0px_rgba(44,54,87,0.09),_0px_4.932px_11.836px_0px_rgba(44,54,87,0.10)]"
                            src="/demo/images/landing/visitor-conversion-widget.png"
                            alt="Visitor Conversion Widget"
                        />
                        <img
                            class="dark:block hidden rounded-2xl w-full h-auto shadow-[0px_129.205px_36.493px_0px_rgba(44,54,87,0.00),_0px_82.849px_33.534px_0px_rgba(44,54,87,0.01),_0px_46.356px_27.616px_0px_rgba(44,54,87,0.05),_0px_20.712px_20.712px_0px_rgba(44,54,87,0.09),_0px_4.932px_11.836px_0px_rgba(44,54,87,0.10)]"
                            src="/demo/images/landing/visitor-conversion-widget-dark.png"
                            alt="Visitor Conversion Widget"
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
