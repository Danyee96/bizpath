<script setup>
import { ref } from 'vue';
import Logo from '@/components/icons/Logo.vue';
import AnimatedBorder from '../shared/AnimatedBorder.vue';

const isVideoModalOpen = ref(false);

const openVideoModal = () => {
    isVideoModalOpen.value = true;
};

const closeVideoModal = () => {
    isVideoModalOpen.value = false;
};
</script>
<template>
    <div class="relative pt-16 md:pt-48">
        <SurfaceLine class="-top-0 -left-20 2xl:left-0 md:w-[44vw] scale-y-[-1]" />
        <SurfaceLine class="-top-0 -right-20 2xl:right-0 md:w-[44vw] scale-x-[-1] scale-y-[-1]" />
        <div class="landing-container !max-w-[60rem]">
            <!-- Enhanced Header with Gradient -->
            <h2 class="text-4xl md:text-6xl font-bold text-center mx-auto !leading-[125%] mb-6">
                <span style="color: var(--theme-text-primary);">Optimize Your Business</span><br />
                <span class="bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent">with SaaS Solutions</span>
            </h2>
            <p class="mt-6 text-center mx-auto text-lg md:text-xl max-w-3xl leading-relaxed" style="color: var(--theme-text-secondary);">
                Discover how our platform transforms your business by enhancing efficiency, reducing costs, and simplifying daily tasks with powerful analytics and automation.
            </p>
            <!-- Enhanced Main Dashboard Preview -->
            <div class="px-2 mt-16">
                <div class="relative mx-auto max-w-5xl">
                    <!-- Background Gradient -->
                    <div class="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-3xl blur-3xl"></div>
                    
                    <!-- Main Container -->
                    <div class="relative rounded-3xl p-1" style="background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05)); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.2);">
                        <AnimatedBorder />
                        <div class="rounded-2xl overflow-hidden" style="background-color: var(--theme-card-bg);">
                            <img
                                src="/demo/images/landing/general-sales-widget.png"
                                alt="Advanced Analytics Dashboard"
                                class="block dark:hidden w-full h-full object-cover shadow-[0px_129.205px_36.493px_0px_rgba(44,54,87,0.00),_0px_82.849px_33.534px_0px_rgba(44,54,87,0.01),_0px_46.356px_27.616px_0px_rgba(44,54,87,0.05),_0px_20.712px_20.712px_0px_rgba(44,54,87,0.09),_0px_4.932px_11.836px_0px_rgba(44,54,87,0.10)]"
                            />
                            <img
                                src="/demo/images/landing/general-sales-widget-dark.png"
                                alt="Advanced Analytics Dashboard"
                                class="dark:block hidden w-full h-full object-cover shadow-[0px_129.205px_36.493px_0px_rgba(44,54,87,0.00),_0px_82.849px_33.534px_0px_rgba(44,54,87,0.01),_0px_46.356px_27.616px_0px_rgba(44,54,87,0.05),_0px_20.712px_20.712px_0px_rgba(44,54,87,0.09),_0px_4.932px_11.836px_0px_rgba(44,54,87,0.10)]"
                            />
                        </div>
                    </div>
                    
                    <!-- Floating Elements -->
                    <div class="absolute -top-6 -left-6 w-12 h-12 bg-green-500 rounded-full opacity-20 blur-lg animate-pulse"></div>
                    <div class="absolute -bottom-6 -right-6 w-16 h-16 bg-blue-500 rounded-full opacity-20 blur-lg animate-pulse" style="animation-delay: 1s;"></div>
                </div>
            </div>
            <!-- Enhanced Divider with Logo -->
            <div class="my-16 w-full flex items-center gap-4 md:gap-7">
                <div class="flex items-center flex-1">
                    <span class="w-2 h-2 rounded-full bg-gradient-to-r from-green-500 to-blue-500"></span>
                    <span class="h-px flex-1 bg-gradient-to-r from-green-500/50 to-blue-500/50"></span>
                    <span class="w-2 h-2 rounded-full bg-gradient-to-r from-green-500 to-blue-500"></span>
                </div>
                <div class="p-3 rounded-xl" style="background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.1);">
                    <Logo :height="56" />
                </div>
                <div class="flex items-center flex-1">
                    <span class="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-green-500"></span>
                    <span class="h-px flex-1 bg-gradient-to-r from-blue-500/50 to-green-500/50"></span>
                    <span class="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-green-500"></span>
                </div>
            </div>
            <!-- Enhanced Widget Showcase -->
            <div class="flex flex-col lg:flex-row gap-8 md:gap-12 px-2">
                <!-- Product Analytics Widget -->
                <div class="flex-1 group">
                    <div class="relative mx-auto max-w-md lg:max-w-none">
                        <!-- Background Gradient -->
                        <div class="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        <div class="relative rounded-3xl p-1 transition-all duration-300 group-hover:scale-105" style="background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05)); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.2);">
                            <AnimatedBorder />
                            <div class="rounded-2xl overflow-hidden" style="background-color: var(--theme-card-bg);">
                                <img
                                    src="/demo/images/landing/total-product-widget.png"
                                    alt="Product Analytics Dashboard"
                                    class="block dark:hidden w-full h-full object-cover shadow-[0px_129.205px_36.493px_0px_rgba(44,54,87,0.00),_0px_82.849px_33.534px_0px_rgba(44,54,87,0.01),_0px_46.356px_27.616px_0px_rgba(44,54,87,0.05),_0px_20.712px_20.712px_0px_rgba(44,54,87,0.09),_0px_4.932px_11.836px_0px_rgba(44,54,87,0.10)]"
                                />
                                <img
                                    src="/demo/images/landing/total-product-widget-dark.png"
                                    alt="Product Analytics Dashboard"
                                    class="dark:block hidden w-full h-full object-cover shadow-[0px_129.205px_36.493px_0px_rgba(44,54,87,0.00),_0px_82.849px_33.534px_0px_rgba(44,54,87,0.01),_0px_46.356px_27.616px_0px_rgba(44,54,87,0.05),_0px_20.712px_20.712px_0px_rgba(44,54,87,0.09),_0px_4.932px_11.836px_0px_rgba(44,54,87,0.10)]"
                                />
                            </div>
                        </div>
                        
                        <!-- Feature Tag -->
                        <div class="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                            <span class="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-lg">
                                Product Analytics
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Customer Insights Widget -->
                <div class="flex-1 group">
                    <div class="relative mx-auto max-w-md lg:max-w-none">
                        <!-- Background Gradient -->
                        <div class="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        <div class="relative rounded-3xl p-1 transition-all duration-300 group-hover:scale-105" style="background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05)); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.2);">
                            <AnimatedBorder />
                            <div class="rounded-2xl overflow-hidden" style="background-color: var(--theme-card-bg);">
                                <img
                                    src="/demo/images/landing/total-customers-widget.png"
                                    alt="Customer Insights Dashboard"
                                    class="block dark:hidden w-full h-full object-cover shadow-[0px_129.205px_36.493px_0px_rgba(44,54,87,0.00),_0px_82.849px_33.534px_0px_rgba(44,54,87,0.01),_0px_46.356px_27.616px_0px_rgba(44,54,87,0.05),_0px_20.712px_20.712px_0px_rgba(44,54,87,0.09),_0px_4.932px_11.836px_0px_rgba(44,54,87,0.10)]"
                                />
                                <img
                                    src="/demo/images/landing/total-customers-widget-dark.png"
                                    alt="Customer Insights Dashboard"
                                    class="dark:block hidden w-full h-full object-cover shadow-[0px_129.205px_36.493px_0px_rgba(44,54,87,0.00),_0px_82.849px_33.534px_0px_rgba(44,54,87,0.01),_0px_46.356px_27.616px_0px_rgba(44,54,87,0.05),_0px_20.712px_20.712px_0px_rgba(44,54,87,0.09),_0px_4.932px_11.836px_0px_rgba(44,54,87,0.10)]"
                                />
                            </div>
                        </div>
                        
                        <!-- Feature Tag -->
                        <div class="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                            <span class="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full shadow-lg">
                                Customer Insights
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Enhanced CTA Section -->
            <div class="text-center mt-20">
                <div class="relative inline-block p-8 rounded-3xl" style="background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.2);">
                    <div class="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-3xl blur-xl"></div>
                    <div class="relative">
                        <h3 class="text-2xl md:text-3xl font-bold mb-4" style="color: var(--theme-text-primary);">See It in Action</h3>
                        <p class="text-lg mb-6 max-w-lg mx-auto" style="color: var(--theme-text-secondary);">
                            Experience the power of our analytics and automation tools with a personalized demo.
                        </p>
                        <button @click="openVideoModal" class="group px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-xl transition-all duration-300 hover:from-green-600 hover:to-blue-700 hover:scale-105 shadow-lg hover:shadow-xl">
                            <span class="flex items-center gap-2">
                                <i class="pi pi-play-circle"></i>
                                Watch Live Demo
                            </span>
                        </button>
                    </div>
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
