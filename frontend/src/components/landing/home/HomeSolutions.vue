<script setup>
import Analytics from '@/components/icons/Analytics.vue';
import ArCube from '@/components/icons/ArCube.vue';
import BezierCurves from '@/components/icons/BezierCurves.vue';
import { markRaw, ref } from 'vue';

const solutions = ref([
    {
        title: 'Strategy Project Management',
        description: 'Automate repetitive tasks, allowing your team to focus on strategic, high-impact activities. Our platform simplifies complex processes, boosting productivity effortlessly.',
        icon: markRaw(BezierCurves)
    },

    {
        title: 'Project Management',
        description: 'Access powerful data insights instantly to make smarter, data-driven decisions. Stay ahead of the competition with up-to-the-minute reports and visual dashboards.',
        icon: markRaw(Analytics)
    },

    {
        title: 'Counsils & Committees Module',
        description: 'Easily connect with your favorite tools and platforms to streamline your workflow. Our integrations ensure smooth data flow and minimize disruptions to your operations.',
        icon: markRaw(ArCube)
    }
]);
</script>
<template>
    <div class="relative pt-16 md:pt-32">
        <SurfaceLine class="-top-16 -left-16 2xl:left-0 md:w-[44vw] scale-y-[-1]" />
        <SurfaceLine class="-top-16 -right-16 2xl:right-0 md:w-[44vw] scale-x-[-1] scale-y-[-1]" />
        <div class="landing-container">
            <h2 class="text-3xl md:text-5xl font-medium text-center mx-auto !leading-[125%]" style="color: var(--theme-text-primary);">
                Our Products
            </h2>
            <!-- <p class="mt-6 text-base md:text-lg max-w-md md:max-w-xl mx-auto text-center" style="color: var(--theme-text-secondary);">Discover how our platform transforms your business by enhancing efficiency, reducing costs, and simplifying daily tasks.</p> -->
            <div class="mt-12 flex flex-col md:flex-row justify-center gap-6">
                <div v-for="(item, index) of solutions" :key="index" class="p-2 flex-1 md:max-w-[20rem] rounded-3xl border" style="background-color: var(--theme-bg-secondary); border-color: var(--theme-card-border);">
                    <div
                        class="p-4 space-y-8 rounded-2xl shadow-[0px_129.205px_36.493px_0px_rgba(44,54,87,0.00),_0px_82.849px_33.534px_0px_rgba(44,54,87,0.01),_0px_46.356px_27.616px_0px_rgba(44,54,87,0.05),_0px_20.712px_20.712px_0px_rgba(44,54,87,0.09),_0px_4.932px_11.836px_0px_rgba(44,54,87,0.10)]"
                        style="background-color: var(--theme-card-bg);"
                    >
                        <div class="w-[4.5rem] h-[4.5rem] rounded-2xl flex items-center justify-center" style="background-color: var(--theme-bg-secondary);">
                            <component :is="item.icon" class="translate-y-1" />
                        </div>
                        <div>
                            <h5 class="text-lg font-medium" style="color: var(--theme-text-primary);">{{ item.title }}</h5>
                            <p class="mt-2 leading-6" style="color: var(--theme-text-secondary);">{{ item.description }}</p>
                        </div>
                        <a href="" class="flex items-center justify-between gap-2" style="color: var(--theme-text-accent);">
                            <span class="font-medium flex-1">Learn More </span>
                            <i class="pi pi-arrow-right" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
