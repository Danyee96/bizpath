<script setup>
import { onMounted } from 'vue';
import { useScrollAnimation } from '@/composables/useScrollAnimation';
import SurfaceLine from '@/components/icons/SurfaceLine.vue';
import AnimatedBorder from '../shared/AnimatedBorder.vue';
import CustomersBadge from '../shared/CustomersBadge.vue';
import CustomersGrid from '../shared/CustomersGrid.vue';

const { fadeInUp, scaleIn, staggerIn } = useScrollAnimation();

onMounted(() => {
    // Small delay to ensure DOM is fully loaded
    setTimeout(() => {
        // Animate features hero elements with proper sequence
        fadeInUp('.features-badge', { duration: 0.8, delay: 0.2 });
        fadeInUp('.features-title', { duration: 1, delay: 0.4 });
        fadeInUp('.features-description', { duration: 0.8, delay: 0.6 });
        staggerIn(['.features-stats .stat-item'], { delay: 0.8, stagger: 0.15 });
        scaleIn('.features-dashboard', { duration: 1.2, delay: 1.2, scale: 0.9 });
        fadeInUp('.features-customers', { duration: 0.8, delay: 1.6 });
    }, 100);
});
</script>
<template>
    <div class="overflow-hidden">
        <SurfaceLine class="top-16 -left-36 2xl:left-0 md:w-[32vw]" />
        <SurfaceLine class="top-16 -right-36 2xl:right-0 md:w-[32vw] scale-x-[-1]" />
        <SurfaceLine class="-top-14 -left-20 2xl:left-0 md:w-[42vw] scale-y-[-1]" />
        <SurfaceLine class="-top-14 -right-20 2xl:right-0 md:w-[42vw] scale-x-[-1] scale-y-[-1]" />
        <SurfaceLine class="top-[410px] -left-36 2xl:left-0 md:w-[42vw] scale-y-[0.5]" />
        <SurfaceLine class="top-[410px] -right-36 2xl:right-0 md:w-[42vw] scale-y-[0.5] scale-x-[-1]" />
                <div class="landing-container pt-56 md:pb-24">
            <div class="features-badge">
                <CustomersBadge />
            </div>
            
            <!-- Enhanced Features Header -->
            <div class="text-center mb-16">
                <h1 class="features-title text-4xl md:text-6xl font-bold mb-6">
                    <span style="color: var(--theme-text-primary);">Powerful Features</span><br />
                    <span class="bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent">
                        Built for Success
                    </span>
                </h1>
                <p class="features-description text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed" style="color: var(--theme-text-secondary);">
                    Discover comprehensive tools and capabilities designed to transform your workflow, boost productivity, and drive exceptional business results.
                </p>
            </div>

            <!-- Enhanced Feature Cards Grid -->
            <div class="features-stats grid lg:grid-cols-3 gap-8 mb-20">
                <!-- Analytics Card -->
                <div class="stat-item group relative p-8 rounded-2xl transition-all duration-300 hover:scale-105" style="background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.1);">
                    <div class="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div class="relative">
                        <div class="flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white mb-6">
                            <Analytics class="w-8 h-8" />
                        </div>
                        <h3 class="text-2xl font-bold mb-4" style="color: var(--theme-text-primary);">Advanced Analytics</h3>
                        <p class="leading-relaxed" style="color: var(--theme-text-secondary);">
                            Gain deep insights into your business performance with comprehensive analytics, real-time reporting, and customizable dashboards that drive informed decision-making.
                        </p>
                        <div class="mt-6">
                            <span class="inline-flex items-center gap-2 text-blue-500 font-semibold group-hover:gap-3 transition-all duration-300">
                                Learn more <i class="pi pi-arrow-right"></i>
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Automation Card -->
                <div class="stat-item group relative p-8 rounded-2xl transition-all duration-300 hover:scale-105" style="background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.1);">
                    <div class="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div class="relative">
                        <div class="flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-green-600 text-white mb-6">
                            <BezierCurves class="w-8 h-8" />
                        </div>
                        <h3 class="text-2xl font-bold mb-4" style="color: var(--theme-text-primary);">Smart Automation</h3>
                        <p class="leading-relaxed" style="color: var(--theme-text-secondary);">
                            Streamline repetitive tasks and workflows with intelligent automation tools that save time, reduce errors, and boost overall operational efficiency.
                        </p>
                        <div class="mt-6">
                            <span class="inline-flex items-center gap-2 text-green-500 font-semibold group-hover:gap-3 transition-all duration-300">
                                Learn more <i class="pi pi-arrow-right"></i>
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Integration Card -->
                <div class="stat-item group relative p-8 rounded-2xl transition-all duration-300 hover:scale-105" style="background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.1);">
                    <div class="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div class="relative">
                        <div class="flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 text-white mb-6">
                            <ArCube class="w-8 h-8" />
                        </div>
                        <h3 class="text-2xl font-bold mb-4" style="color: var(--theme-text-primary);">Seamless Integration</h3>
                        <p class="leading-relaxed" style="color: var(--theme-text-secondary);">
                            Connect with your favorite tools and platforms through our extensive integration library, ensuring smooth data flow across your entire tech stack.
                        </p>
                        <div class="mt-6">
                            <span class="inline-flex items-center gap-2 text-purple-500 font-semibold group-hover:gap-3 transition-all duration-300">
                                Learn more <i class="pi pi-arrow-right"></i>
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Enhanced CTA Section -->
            <div class="text-center">
                <div class="relative inline-block p-8 rounded-3xl" style="background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.2);">
                    <div class="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-3xl blur-xl"></div>
                    <div class="relative">
                        <h2 class="text-3xl font-bold mb-4" style="color: var(--theme-text-primary);">Ready to Transform Your Business?</h2>
                        <p class="text-lg mb-8 max-w-2xl" style="color: var(--theme-text-secondary);">
                            Join thousands of companies that have already revolutionized their operations with our powerful platform.
                        </p>
                        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button class="group px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-xl transition-all duration-300 hover:from-green-600 hover:to-green-700 hover:scale-105 shadow-lg hover:shadow-xl">
                                <span class="flex items-center gap-2">
                                    <i class="pi pi-rocket"></i>
                                    Start Free Trial
                                </span>
                            </button>
                            <button class="group px-8 py-4 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl transition-all duration-300 hover:border-green-500 hover:text-green-600 dark:hover:text-green-400" style="background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(10px);">
                                <span class="flex items-center gap-2">
                                    <i class="pi pi-calendar"></i>
                                    Schedule Demo
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
