<script setup>
import Logo from '@/components/icons/Logo.vue';
import CompactLanguageSwitcher from '@/components/ui/CompactLanguageSwitcher.vue';
import { onMounted, onUnmounted, ref } from 'vue';

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);

const leftSide = ref([
    {
        label: 'Home',
        href: '/landing'
    },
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
    }
]);

const handleScroll = () => {
    isScrolled.value = window.scrollY > 50;
};

const buttonClass = 'px-4 py-2 transition-all font-medium';

const mobileNavbarRef = ref(null);

const handleClickOutside = (event) => {
    if (mobileNavbarRef.value && !mobileNavbarRef.value.contains(event.target)) {
        isMobileMenuOpen.value = false;
    }
};

onMounted(() => {
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('click', handleClickOutside);
    handleScroll(); // Check initial scroll position
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
    document.removeEventListener('click', handleClickOutside);
});
</script>

<template>
    <!-- Desktop Navigation -->
    <div class="lg:block hidden fixed left-1/2 -translate-x-1/2 z-50 w-fit transition-all duration-300" 
         :class="isScrolled ? 'top-4' : 'top-6'">
        <!-- Enhanced Glassmorphism Background -->
        <div class="navbar-outer rounded-full p-1 transition-all duration-300" 
             :class="isScrolled ? 'navbar-scrolled' : 'navbar-top'">
            <nav
                class="navbar-inner rounded-full flex items-center transition-all duration-300"
                :class="isScrolled ? 'px-8 py-4' : 'px-6 py-3'"
            >
                <!-- Left Navigation Items -->
                <div class="flex items-center gap-1">
                    <template v-for="item in leftSide" :key="item.label">
                        <RouterLink :to="item.href" class="group">
                            <button class="btn btn-ghost btn-sm">
                                {{ item.label }}
                            </button>
                        </RouterLink>
                    </template>
                </div>
                
                <!-- Centered Logo as Home Link -->
                <button @click="$router.push('/landing')" class="relative group cursor-pointer transition-all duration-300"
                        :class="isScrolled ? 'mx-10' : 'mx-8'">
                    <div class="logo-container rounded-full transition-all duration-300 group-hover:shadow-lg group-hover:scale-105" 
                         :class="isScrolled ? 'px-6 py-3.5' : 'px-5 py-3'">
                        <Logo variant="full" :height="isScrolled ? 28 : 24" />
                    </div>
                </button>
                
                <!-- Right Navigation Items -->
                <div class="flex items-center gap-3">
                    <!-- Login Button -->
                    <template v-for="item in rightSide" :key="item.label">
                        <RouterLink :to="item.href" class="group">
                            <button class="btn btn-ghost btn-sm">
                                {{ item.label }}
                            </button>
                        </RouterLink>
                    </template>
                    
                    <!-- Language Switcher -->
                    <CompactLanguageSwitcher class="relative z-10" />
                </div>
            </nav>
        </div>
    </div>
    <div ref="mobileNavbarRef" class="lg:hidden fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full transition-[max-width] duration-300 px-4" :class="isMobileMenuOpen ? 'max-w-[20rem] md:max-w-[24rem]' : 'max-w-[12rem]'">
        <!-- Enhanced Mobile Navigation with Glassmorphism -->
        <div class="mobile-navbar-outer lg:hidden rounded-2xl p-1">
            <nav class="mobile-navbar-inner w-full rounded-xl p-4">
                <!-- Mobile Header -->
                <div class="flex items-center justify-between">
                    <button @click="$router.push('/landing')" class="group cursor-pointer">
                        <div class="flex items-center gap-3 p-2 rounded-xl transition-all duration-300 group-hover:shadow-md">
                            <Logo :height="22" />
                            <Transition name="fade">
                                <span v-show="isMobileMenuOpen" class="font-bold text-lg" style="color: var(--theme-text-primary);">BizPath</span>
                            </Transition>
                        </div>
                    </button>
                    
                    <!-- Enhanced Mobile Menu Toggle -->
                    <button 
                        @click="isMobileMenuOpen = !isMobileMenuOpen" 
                        class="btn btn-ghost btn-sm btn-icon"
                    >
                        <i class="pi pi-bars text-lg"></i>
                    </button>
                </div>
                
                <!-- Mobile Menu Items -->
                <div class="transition-all duration-300 overflow-hidden" :class="isMobileMenuOpen ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'">
                    <div class="space-y-2">
                        <!-- Navigation Links -->
                        <div class="space-y-1">
                            <template v-for="item in leftSide" :key="item.label">
                                <RouterLink :to="item.href" class="block">
                                    <button class="btn btn-ghost btn-md btn-full justify-start">
                                        {{ item.label }}
                                    </button>
                                </RouterLink>
                            </template>
                            
                            <!-- Contact Link in Navigation Section -->
                            <RouterLink to="/landing/contact" class="block">
                                <button class="btn btn-ghost btn-md btn-full justify-start">
                                    Contact
                                </button>
                            </RouterLink>
                        </div>
                        
                        <!-- Divider -->
                        <div class="h-px my-4" style="background: linear-gradient(to right, transparent, var(--theme-border-light), transparent);"></div>
                        
                        <!-- Action Buttons - Login and Language Switcher -->
                        <div class="space-y-3">
                            <RouterLink to="/auth/login" class="block">
                                <button class="btn btn-outline btn-md btn-full">
                                    Login
                                </button>
                            </RouterLink>
                            
                            <!-- Language Switcher for Mobile -->
                            <div class="flex justify-center">
                                <CompactLanguageSwitcher />
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    </div>
</template>

<style>
/* Navbar Glassmorphism Styles with Dark Mode Support - Using Global Styles */

/* CSS Variables for Theme Support */
.navbar-outer {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Light Mode Styles */
.navbar-top {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.navbar-scrolled {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(15px);
    border: 1px solid rgba(255, 255, 255, 0.25);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}

.navbar-inner {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.mobile-navbar-outer {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(15px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.mobile-navbar-inner {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
}

.logo-container {
    background: linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(59, 130, 246, 0.1));
    border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Dark Mode Styles */
.app-dark .navbar-top {
    background: rgba(0, 0, 0, 0.2) !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3) !important;
}

.app-dark .navbar-scrolled {
    background: rgba(0, 0, 0, 0.3) !important;
    border: 1px solid rgba(255, 255, 255, 0.15) !important;
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5) !important;
}

.app-dark .navbar-inner {
    background: rgba(30, 30, 30, 0.9) !important;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4) !important;
}

.app-dark .mobile-navbar-outer {
    background: rgba(0, 0, 0, 0.2) !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3) !important;
}

.app-dark .mobile-navbar-inner {
    background: rgba(30, 30, 30, 0.9) !important;
}

.app-dark .logo-container {
    background: linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(59, 130, 246, 0.2)) !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
}

/* Fade Transition for Mobile Menu */
.fade-enter-active,
.fade-leave-active {
    transition:
        opacity 0.3s ease,
        max-width 0.1s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    max-width: 0;
}
</style>
