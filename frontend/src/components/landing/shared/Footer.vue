<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useScrollAnimation } from '@/composables/useScrollAnimation';
import SurfaceLine from '@/components/icons/SurfaceLine.vue';
import bizpathLogo from '@/assets/images/logo/bizpath-logo.webp';
import bizpathLogoLight from '@/assets/images/logo/bizpath-logo-light.webp';

const router = useRouter();
const route = useRoute();
const { fadeInUp, staggerIn, refreshScrollTrigger, killAllAnimations } = useScrollAnimation();

const leftSide = ref([
    {
        label: 'Features',
        href: '/landing/features'
    },
    {
        label: 'Pricing',
        href: '/landing/pricing'
    }
]);
const rightSide = ref([
    {
        label: 'Contact',
        href: '/landing/contact'
    },
    {
        label: 'Login',
        href: '/auth/login'
    },
    {
        label: 'Register',
        href: '/auth/register'
    }
]);
// BizPath's social profiles, e.g. { icon: 'pi pi-linkedin', href: 'https://www.linkedin.com/company/<handle>/' }.
// An icon renders for each entry; the list is empty until the real profile URLs are known.
const socialLinks = ref([]);
const buttonClass = 'px-4 py-2 transition-all font-medium relative rounded-full duration-300 text-sm';

// Function to initialize animations
        const initializeAnimations = () => {
            killAllAnimations()
            
            setTimeout(() => {
                const footerElements = [
                    footerRef.value?.querySelector('.footer-top'),
                    footerRef.value?.querySelector('.footer-bottom')
                ].filter(Boolean)
                
                if (footerElements.length > 0) {
                    staggerIn(footerElements, {
                        y: 50,
                        duration: 0.8,
                        stagger: 0.2,
                        start: "top 90%",
                        once: false
                    })
                }
            }, 100)
        }

onMounted(() => {
    initializeAnimations();
});

// Watch for route changes and reinitialize animations
watch(() => route.path, (newPath, oldPath) => {
    if (newPath !== oldPath) {
        // Scroll to top on route change for better UX
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
        
        // Reinitialize animations for the new page
        setTimeout(() => {
            initializeAnimations();
        }, 300);
    }
});

onUnmounted(() => {
    killAllAnimations();
});
</script>

<template>
    <div class="relative py-12">
        <SurfaceLine class="top-36 -left-72 2xl:-left-40 md:w-[48vw]" />
        <SurfaceLine class="top-36 -right-72 2xl:-right-40 md:w-[48vw] scale-x-[-1]" />
        
        <!-- Compact Footer Design -->
        <footer class="footer-container landing-container max-w-4xl">
            <!-- Main Footer Container -->
            <div class="footer-content p-6 rounded-2xl">
                <!-- Top Section - Logo and Navigation -->
                <div class="flex flex-col lg:flex-row items-center justify-between gap-6 mb-6">
                    <!-- Logo and Brand -->
                    <button @click="$router.push('/landing')" class="group cursor-pointer flex items-center gap-3">
                        <div>
                            <img :src="bizpathLogo" alt="BizPath" class="footer-logo footer-logo--on-light h-8 w-auto" />
                            <img :src="bizpathLogoLight" alt="BizPath" class="footer-logo footer-logo--on-dark h-8 w-auto" />
                        </div>
                    </button>
                    
                    <!-- Compact Navigation -->
                    <div class="footer-nav flex items-center gap-4">
                        <template v-for="item in leftSide" :key="item.label">
                            <RouterLink :to="item.href" class="group">
                                <button class="btn btn-ghost btn-sm">
                                    {{ item.label }}
                                </button>
                            </RouterLink>
                        </template>
                        <RouterLink to="/landing/contact" class="group">
                            <button class="btn btn-ghost btn-sm">
                                Contact
                            </button>
                        </RouterLink>
                    </div>
                    
                    <!-- Auth Actions -->
                    <div class="flex items-center gap-3">
                        <RouterLink to="/auth/login">
                            <button class="btn btn-ghost btn-sm">
                                Login
                            </button>
                        </RouterLink>
                        <RouterLink to="/auth/register">
                            <button class="btn btn-primary btn-sm">
                                Register
                            </button>
                        </RouterLink>
                    </div>
                </div>
                
                <!-- Bottom Section - Social and Copyright -->
                <div class="footer-bottom flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t" style="border-color: var(--theme-border-light);">
                    <!-- Social Links -->
                    <div class="footer-social flex items-center gap-3">
                        <template v-for="item in socialLinks" :key="item.icon">
                            <a :href="item.href" target="_blank" rel="noopener noreferrer" class="group">
                                <div class="social-icon w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                                    <i :class="item.icon" class="text-xs group-hover:text-blue-500 transition-colors duration-300" style="color: var(--theme-text-secondary);" />
                                </div>
                            </a>
                        </template>
                    </div>
                    
                    <!-- Copyright -->
                    <div class="flex items-center gap-2 text-xs" style="color: var(--theme-text-secondary);">
                        <span>© {{ new Date().getFullYear() }} BizPath</span>
                    </div>
                </div>
            </div>
        </footer>
    </div>
</template>

<style>
/* Footer Glassmorphism Styles with Dark Mode Support */

/* Light Mode Footer */
.footer-content {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
    backdrop-filter: blur(15px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.social-icon {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Dark Mode Footer */
.app-dark .footer-content {
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.1)) !important;
    backdrop-filter: blur(15px);
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3) !important;
}

.app-dark .social-icon {
    background: rgba(255, 255, 255, 0.05) !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
}

/* Logo variant per theme */
.footer-logo--on-dark {
    display: none;
}

.app-dark .footer-logo--on-light {
    display: none;
}

.app-dark .footer-logo--on-dark {
    display: block;
}

/* Ensure footer is visible and not hidden */
.footer-container {
    position: relative;
    z-index: 10;
    margin-top: 2rem;
}

/* Improve footer visibility in dark mode */
.app-dark .footer-container {
    opacity: 1;
}
</style>
