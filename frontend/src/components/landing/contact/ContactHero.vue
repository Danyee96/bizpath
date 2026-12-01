<script setup>
import { ref, onMounted } from 'vue';
import { useScrollAnimation } from '@/composables/useScrollAnimation';
import SurfaceLine from '@/components/icons/SurfaceLine.vue';
import CustomersBadge from '../shared/CustomersBadge.vue';
import CustomersGrid from '../shared/CustomersGrid.vue';

const { fadeInUp, fadeInLeft, fadeInRight, staggerIn } = useScrollAnimation();

const inputWrapperClass = 'p-2 rounded-full bg-surface-50 dark:bg-surface-950 border ';
const inputClass =
    'w-full px-4 py-2 !text-base rounded-full outline-none placeholder:text-surface-500 bg-surface-0 dark:bg-surface-900 shadow-[0px_42px_12px_0px_rgba(0,0,0,0.00),_0px_27px_11px_0px_rgba(0,0,0,0.01),_0px_15px_9px_0px_rgba(0,0,0,0.02),_0px_7px_7px_0px_rgba(0,0,0,0.03),_0px_2px_4px_0px_rgba(0,0,0,0.04)]';

const formValues = ref({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
});

onMounted(() => {
    // Small delay to ensure DOM is fully loaded
    setTimeout(() => {
        // Animate contact form elements with proper sequence
        fadeInUp('.contact-badge', { duration: 0.8, delay: 0.2 });
        fadeInLeft('.contact-content', { duration: 0.8, delay: 0.4 });
        fadeInRight('.contact-form', { duration: 0.8, delay: 0.6 });
        staggerIn(['.contact-info .info-item'], { delay: 0.8, stagger: 0.15 });
        staggerIn(['.contact-form .form-field'], { delay: 1, stagger: 0.1 });
    }, 100);
});
</script>

<template>
    <div class="overflow-hidden">
        <SurfaceLine class="top-16 -left-36 2xl:left-0 md:w-[32vw]" />
        <SurfaceLine class="top-16 -right-36 2xl:right-0 md:w-[32vw] scale-x-[-1]" />
        <SurfaceLine class="-top-14 -left-20 2xl:left-0 md:w-[44vw] scale-y-[-1]" />
        <SurfaceLine class="-top-14 -right-20 2xl:right-0 md:w-[44vw] scale-x-[-1] scale-y-[-1]" />
        <div class="landing-container pt-56 md:pb-24">
        <div class="contact-badge">
            <CustomersBadge />
        </div>
        <h1 class="text-4xl md:text-7xl font-medium text-center mx-auto !leading-[125%]" style="color: var(--theme-text-primary);">
            Let's Make Your <br />
            Dreams Come True
        </h1>
        <p class="mt-6 text-center mx-auto text-base md:text-lg max-w-md md:max-w-xl" style="color: var(--theme-text-secondary);">We are here to help you. Our expert teams are here to help you get one step closer to your dreams</p>
        
        <!-- Enhanced Contact Form -->
        <div class="max-w-4xl mx-auto mb-16 md:mb-44 mt-12">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <!-- Contact Form -->
                <div class="contact-form order-2 lg:order-1">
                    <div class="p-8 rounded-2xl border backdrop-blur-sm landing-card" style="
                        background: var(--landing-card-bg, rgba(255, 255, 255, 0.7));
                        border-color: var(--landing-card-border, var(--theme-card-border)); 
                        box-shadow: var(--landing-card-shadow, 0 20px 40px rgba(0, 0, 0, 0.1));
                    ">
                        <h3 class="text-2xl font-bold mb-6" style="color: var(--theme-text-primary);">Send us a message</h3>
                        
                        <form class="space-y-6">
                            <!-- Name Fields -->
                            <div class="form-field grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div class="space-y-2">
                                    <label class="text-sm font-medium" style="color: var(--theme-text-primary);">First Name *</label>
                                    <div class="relative">
                                        <InputText 
                                            v-model="formValues.firstName" 
                                            unstyled 
                                            placeholder="Enter your first name"
                                            class="w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                                            style="
                                                background-color: var(--theme-surface-bg, var(--theme-card-bg)); 
                                                border-color: var(--theme-border-light, var(--theme-border-medium)); 
                                                color: var(--theme-text-primary);
                                            "
                                        />
                                    </div>
                                </div>
                                <div class="space-y-2">
                                    <label class="text-sm font-medium" style="color: var(--theme-text-primary);">Last Name *</label>
                                    <div class="relative">
                                        <InputText 
                                            v-model="formValues.lastName" 
                                            unstyled 
                                            placeholder="Enter your last name"
                                            class="w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                                            style="
                                                background-color: var(--theme-surface-bg, var(--theme-card-bg)); 
                                                border-color: var(--theme-border-light, var(--theme-border-medium)); 
                                                color: var(--theme-text-primary);
                                            "
                                        />
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Email Field -->
                            <div class="form-field space-y-2">
                                <label class="text-sm font-medium" style="color: var(--theme-text-primary);">Email Address *</label>
                                <div class="relative">
                                    <i class="pi pi-envelope absolute left-4 top-1/2 transform -translate-y-1/2" style="color: var(--theme-text-secondary);"></i>
                                    <InputText 
                                        v-model="formValues.email" 
                                        unstyled 
                                        placeholder="Enter your email address"
                                        class="w-full pl-12 pr-4 py-3 rounded-xl border transition-all duration-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                                        style="
                                            background-color: var(--theme-surface-bg, var(--theme-card-bg)); 
                                            border-color: var(--theme-border-light, var(--theme-border-medium)); 
                                            color: var(--theme-text-primary);
                                        "
                                    />
                                </div>
                            </div>
                            
                            <!-- Phone Field -->
                            <div class="form-field space-y-2">
                                <label class="text-sm font-medium" style="color: var(--theme-text-primary);">Phone Number</label>
                                <div class="relative">
                                    <i class="pi pi-phone absolute left-4 top-1/2 transform -translate-y-1/2" style="color: var(--theme-text-secondary);"></i>
                                    <InputText 
                                        v-model="formValues.phone" 
                                        unstyled 
                                        placeholder="Enter your phone number"
                                        class="w-full pl-12 pr-4 py-3 rounded-xl border transition-all duration-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                                        style="
                                            background-color: var(--theme-surface-bg, var(--theme-card-bg)); 
                                            border-color: var(--theme-border-light, var(--theme-border-medium)); 
                                            color: var(--theme-text-primary);
                                        "
                                    />
                                </div>
                            </div>
                            
                            <!-- Message Field -->
                            <div class="space-y-2">
                                <label class="text-sm font-medium" style="color: var(--theme-text-primary);">Message *</label>
                                <Textarea 
                                    v-model="formValues.message" 
                                    unstyled 
                                    rows="5" 
                                    placeholder="Tell us about your project or how we can help..."
                                    class="w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 resize-none"
                                    style="
                                        background-color: var(--theme-surface-bg, var(--theme-card-bg)); 
                                        border-color: var(--theme-border-light, var(--theme-border-medium)); 
                                        color: var(--theme-text-primary);
                                    "
                                />
                            </div>
                            
                            <!-- Submit Button -->
                            <button 
                                type="submit" 
                                class="w-full"
                                style="
                                    display: inline-flex !important;
                                    align-items: center !important;
                                    justify-content: center !important;
                                    gap: 0.5rem !important;
                                    padding: 16px 32px !important;
                                    background: linear-gradient(135deg, #22c55e, #16a34a) !important;
                                    color: white !important;
                                    border: none !important;
                                    border-radius: 12px !important;
                                    font-weight: 600 !important;
                                    font-size: 16px !important;
                                    cursor: pointer !important;
                                    box-shadow: 0 4px 15px rgba(34, 197, 94, 0.25) !important;
                                    transition: all 0.3s ease !important;
                                    opacity: 1 !important;
                                "
                            >
                                <i class="pi pi-send"></i>
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
                
                <!-- Contact Info -->
                <div class="contact-content order-1 lg:order-2 space-y-8">
                    <div class="contact-info">
                        <div>
                        <h3 class="text-2xl font-bold mb-4" style="color: var(--theme-text-primary);">Get in touch</h3>
                        <p class="text-lg mb-8" style="color: var(--theme-text-secondary);">
                            Have a question or want to work together? We'd love to hear from you.
                        </p>
                    </div>
                    
                    <!-- Contact Methods -->
                    <div class="space-y-6">
                        <!-- Email -->
                        <div class="info-item flex items-center gap-4 p-4 rounded-xl border" style="background-color: var(--theme-card-bg); border-color: var(--theme-border-light);">
                            <div class="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-xl flex items-center justify-center">
                                <i class="pi pi-envelope text-green-600 dark:text-green-400"></i>
                            </div>
                            <div>
                                <h4 class="font-semibold" style="color: var(--theme-text-primary);">Email</h4>
                                <p style="color: var(--theme-text-secondary);">hello@bizpath.org</p>
                            </div>
                        </div>
                        
                        <!-- Phone -->
                        <div class="info-item flex items-center gap-4 p-4 rounded-xl border" style="background-color: var(--theme-card-bg); border-color: var(--theme-border-light);">
                            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-xl flex items-center justify-center">
                                <i class="pi pi-phone text-blue-600 dark:text-blue-400"></i>
                            </div>
                            <div>
                                <h4 class="font-semibold" style="color: var(--theme-text-primary);">Phone</h4>
                                <p style="color: var(--theme-text-secondary);">+1 (555) 123-4567</p>
                            </div>
                        </div>
                        
                        <!-- Office -->
                        <div class="info-item flex items-center gap-4 p-4 rounded-xl border" style="background-color: var(--theme-card-bg); border-color: var(--theme-border-light);">
                            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-xl flex items-center justify-center">
                                <i class="pi pi-map-marker text-purple-600 dark:text-purple-400"></i>
                            </div>
                            <div>
                                <h4 class="font-semibold" style="color: var(--theme-text-primary);">Office</h4>
                                <p style="color: var(--theme-text-secondary);">123 Business Ave, Suite 100<br>San Francisco, CA 94105</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Social Links -->
                    <div class="pt-6">
                        <h4 class="font-semibold mb-4" style="color: var(--theme-text-primary);">Follow us</h4>
                        <div class="flex gap-3">
                            <a href="#" class="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors">
                                <i class="pi pi-twitter text-gray-600 dark:text-gray-400 hover:text-green-600"></i>
                            </a>
                            <a href="#" class="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors">
                                <i class="pi pi-linkedin text-gray-600 dark:text-gray-400 hover:text-green-600"></i>
                            </a>
                            <a href="#" class="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors">
                                <i class="pi pi-github text-gray-600 dark:text-gray-400 hover:text-green-600"></i>
                            </a>
                        </div>
                    </div>
                    </div> <!-- Close contact-info -->
                </div> <!-- Close contact-content -->
            </div> <!-- Close grid container -->
        </div> <!-- Close max-w-4xl container -->
        <CustomersGrid />
        </div> <!-- Close landing-container -->
    </div> <!-- Close overflow-hidden -->
</template>
