import { onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Global ScrollTrigger configuration for better performance
ScrollTrigger.config({
    autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"
});

export function useScrollAnimation() {
    let animations = [];

    // Standard Animation Presets
    const ANIMATION_PRESETS = {
        hero: {
            duration: 1,
            delay: 0.2,
            y: 60,
            ease: "power2.out"
        },
        card: {
            duration: 0.8,
            delay: 0.1,
            y: 30,
            ease: "power2.out"
        },
        text: {
            duration: 0.6,
            delay: 0,
            y: 20,
            ease: "power2.out"
        },
        button: {
            duration: 0.5,
            delay: 0,
            y: 20,
            ease: "back.out(1.7)"
        },
        icon: {
            duration: 0.8,
            delay: 0,
            scale: 0.8,
            ease: "back.out(1.7)"
        },
        feature: {
            duration: 0.8,
            delay: 0.1,
            y: 30,
            stagger: 0.15,
            ease: "power2.out"
        },
        pricing: {
            duration: 0.8,
            delay: 0.2,
            y: 40,
            stagger: 0.2,
            ease: "power2.out"
        }
    }

    // Standard Timing Configuration
    const TIMING = {
        fast: 0.3,
        normal: 0.6,
        slow: 1.0,
        stagger: {
            fast: 0.05,
            normal: 0.1,
            slow: 0.2
        }
    }

    // Standard Easing Curves
    const EASING = {
        smooth: "power2.out",
        bouncy: "back.out(1.7)",
        elastic: "elastic.out(1, 0.3)",
        sharp: "expo.out"
    }

    // Utility function to get preset configuration
    const getPreset = (presetName, overrides = {}) => {
        return { ...ANIMATION_PRESETS[presetName], ...overrides }
    }

    // Helper function to apply preset to animation defaults
    const applyPreset = (options, defaultConfig) => {
        if (options.preset) {
            const preset = getPreset(options.preset, options)
            return { ...defaultConfig, ...preset }
        }
        return { ...defaultConfig, ...options }
    }

    onMounted(() => {
        // Batch DOM updates for better performance
        ScrollTrigger.batch("*", {
            onEnter: (elements) => {
                // This helps with performance by batching scroll calculations
            },
            once: true
        });

        // Refresh ScrollTrigger after mounting with a small delay
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 150);
    });

    onUnmounted(() => {
        // Clean up animations
        animations.forEach(animation => {
            if (animation.scrollTrigger) {
                animation.scrollTrigger.kill();
            }
            animation.kill();
        });
        animations = [];
        
        // Kill all ScrollTriggers to prevent memory leaks
        ScrollTrigger.killAll();
    });

    // Fade in from bottom animation
    const fadeInUp = (elements, options = {}) => {
        const defaults = {
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: "power2.out",
            stagger: 0.1,
            trigger: elements,
            start: "top 80%",
            once: true
        };

        const config = applyPreset(options, defaults);

        const animation = gsap.fromTo(elements, 
            { 
                y: config.y, 
                opacity: config.opacity 
            }, 
            {
                y: 0,
                opacity: 1,
                duration: config.duration,
                delay: config.delay,
                ease: config.ease,
                stagger: config.stagger,
                scrollTrigger: {
                    trigger: config.trigger,
                    start: config.start,
                    toggleActions: "play none none reverse",
                    once: config.once
                }
            }
        );

        animations.push(animation);
        return animation;
    };

    // Fade in from left animation
    const fadeInLeft = (elements, options = {}) => {
        const defaults = {
            duration: 0.8,
            x: -50,
            opacity: 0,
            ease: "power2.out",
            trigger: elements,
            start: "top 80%",
            ...options
        };

        const animation = gsap.fromTo(elements, 
            { 
                x: defaults.x, 
                opacity: defaults.opacity 
            }, 
            {
                x: 0,
                opacity: 1,
                duration: defaults.duration,
                ease: defaults.ease,
                scrollTrigger: {
                    trigger: defaults.trigger,
                    start: defaults.start,
                    toggleActions: "play none none reverse"
                }
            }
        );

        animations.push(animation);
        return animation;
    };

    // Fade in from right animation
    const fadeInRight = (elements, options = {}) => {
        const defaults = {
            duration: 0.8,
            x: 50,
            opacity: 0,
            ease: "power2.out",
            trigger: elements,
            start: "top 80%",
            ...options
        };

        const animation = gsap.fromTo(elements, 
            { 
                x: defaults.x, 
                opacity: defaults.opacity 
            }, 
            {
                x: 0,
                opacity: 1,
                duration: defaults.duration,
                ease: defaults.ease,
                scrollTrigger: {
                    trigger: defaults.trigger,
                    start: defaults.start,
                    toggleActions: "play none none reverse"
                }
            }
        );

        animations.push(animation);
        return animation;
    };

    // Scale in animation
    const scaleIn = (elements, options = {}) => {
        const defaults = {
            duration: 0.8,
            scale: 0.8,
            opacity: 0,
            ease: "back.out(1.7)",
            stagger: 0.15,
            trigger: elements,
            start: "top 80%",
            ...options
        };

        const animation = gsap.fromTo(elements, 
            { 
                scale: defaults.scale, 
                opacity: defaults.opacity 
            }, 
            {
                scale: 1,
                opacity: 1,
                duration: defaults.duration,
                ease: defaults.ease,
                stagger: defaults.stagger,
                scrollTrigger: {
                    trigger: defaults.trigger,
                    start: defaults.start,
                    toggleActions: "play none none reverse"
                }
            }
        );

        animations.push(animation);
        return animation;
    };

    // Stagger animation for multiple elements
    const staggerIn = (elements, options = {}) => {
        const defaults = {
            duration: 0.6,
            y: 30,
            opacity: 0,
            ease: "power2.out",
            stagger: 0.1,
            trigger: elements[0],
            start: "top 85%",
            once: true
        };

        const config = applyPreset(options, defaults);

        const animation = gsap.fromTo(elements, 
            { 
                y: config.y, 
                opacity: config.opacity 
            }, 
            {
                y: 0,
                opacity: 1,
                duration: config.duration,
                delay: config.delay,
                ease: config.ease,
                stagger: config.stagger,
                scrollTrigger: {
                    trigger: config.trigger,
                    start: config.start,
                    toggleActions: "play none none reverse",
                    once: config.once
                }
            }
        );

        animations.push(animation);
        return animation;
    };

    // Counter animation for numbers
    const animateCounter = (element, options = {}) => {
        const defaults = {
            duration: 2,
            ease: "power2.out",
            trigger: element,
            start: "top 80%",
            ...options
        };

        const finalValue = parseInt(element.textContent) || 0;
        const obj = { value: 0 };

        const animation = gsap.to(obj, {
            value: finalValue,
            duration: defaults.duration,
            ease: defaults.ease,
            onUpdate: () => {
                element.textContent = Math.floor(obj.value);
            },
            scrollTrigger: {
                trigger: defaults.trigger,
                start: defaults.start,
                toggleActions: "play none none reverse"
            }
        });

        animations.push(animation);
        return animation;
    };

    // Reveal animation with clip-path
    const revealIn = (elements, options = {}) => {
        const defaults = {
            duration: 1,
            ease: "power2.out",
            trigger: elements,
            start: "top 80%",
            ...options
        };

        const animation = gsap.fromTo(elements, 
            { 
                clipPath: "inset(0 100% 0 0)" 
            }, 
            {
                clipPath: "inset(0 0% 0 0)",
                duration: defaults.duration,
                ease: defaults.ease,
                scrollTrigger: {
                    trigger: defaults.trigger,
                    start: defaults.start,
                    toggleActions: "play none none reverse"
                }
            }
        );

        animations.push(animation);
        return animation;
    };

    // Parallax effect
    const parallax = (elements, options = {}) => {
        const defaults = {
            yPercent: -50,
            ease: "none",
            trigger: elements,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            ...options
        };

        const animation = gsap.to(elements, {
            yPercent: defaults.yPercent,
            ease: defaults.ease,
            scrollTrigger: {
                trigger: defaults.trigger,
                start: defaults.start,
                end: defaults.end,
                scrub: defaults.scrub
            }
        });

        animations.push(animation);
        return animation;
    };

    // Rotate in animation
    const rotateIn = (elements, options = {}) => {
        const defaults = {
            duration: 1,
            rotation: 180,
            opacity: 0,
            ease: "back.out(1.7)",
            trigger: elements,
            start: "top 80%",
            ...options
        };

        const animation = gsap.fromTo(elements, 
            { 
                rotation: defaults.rotation, 
                opacity: defaults.opacity 
            }, 
            {
                rotation: 0,
                opacity: 1,
                duration: defaults.duration,
                ease: defaults.ease,
                scrollTrigger: {
                    trigger: defaults.trigger,
                    start: defaults.start,
                    toggleActions: "play none none reverse"
                }
            }
        );

        animations.push(animation);
        return animation;
    };

    // Utility function to refresh all scroll triggers
    const refreshScrollTrigger = () => {
        ScrollTrigger.refresh();
    };

    // Utility function to kill all animations
    const killAllAnimations = () => {
        animations.forEach(animation => {
            if (animation.scrollTrigger) {
                animation.scrollTrigger.kill();
            }
            animation.kill();
        });
        animations = [];
    };

    // Landing Page Specific Animation Helpers
    const animateHeroSection = (container, options = {}) => {
        const elements = {
            badge: container + ' .hero-badge',
            title: container + ' .hero-title',
            description: container + ' .hero-description',
            buttons: container + ' .hero-cta-primary, ' + container + ' .hero-cta-secondary',
            trust: container + ' .hero-trust',
            dashboard: container + ' .hero-dashboard',
            customers: container + ' .hero-customers'
        }

        setTimeout(() => {
            if (document.querySelector(elements.badge)) {
                fadeInUp(elements.badge, { preset: 'text', delay: 0.2 })
            }
            if (document.querySelector(elements.title)) {
                fadeInUp(elements.title, { preset: 'hero', delay: 0.4 })
            }
            if (document.querySelector(elements.description)) {
                fadeInUp(elements.description, { preset: 'text', delay: 0.6 })
            }
            if (document.querySelector(elements.buttons)) {
                staggerIn(elements.buttons, { preset: 'button', delay: 0.8, stagger: 0.15 })
            }
            if (document.querySelector(elements.trust)) {
                fadeInUp(elements.trust, { preset: 'text', delay: 1.0 })
            }
            if (document.querySelector(elements.dashboard)) {
                scaleIn(elements.dashboard, { preset: 'card', delay: 1.2, scale: 0.9 })
            }
            if (document.querySelector(elements.customers)) {
                fadeInUp(elements.customers, { preset: 'card', delay: 1.4 })
            }
        }, 100)
    }

    const animateFeatureGrid = (container, options = {}) => {
        setTimeout(() => {
            const featureCards = container + ' .landing-feature, ' + container + ' .feature-card'
            if (document.querySelector(featureCards)) {
                staggerIn(featureCards, { preset: 'feature', ...options })
            }
        }, 100)
    }

    const animatePricingCards = (container, options = {}) => {
        setTimeout(() => {
            const pricingCards = container + ' .landing-pricing, ' + container + ' .pricing-card'
            if (document.querySelector(pricingCards)) {
                staggerIn(pricingCards, { preset: 'pricing', ...options })
            }
        }, 100)
    }

    const animateSectionContent = (container, options = {}) => {
        const elements = {
            header: container + ' .section-header, ' + container + ' .landing-title',
            description: container + ' .section-description, ' + container + ' .landing-description',
            content: container + ' .section-content'
        }

        setTimeout(() => {
            if (document.querySelector(elements.header)) {
                fadeInUp(elements.header, { preset: 'text', delay: 0.1 })
            }
            if (document.querySelector(elements.description)) {
                fadeInUp(elements.description, { preset: 'text', delay: 0.2 })
            }
            if (document.querySelector(elements.content)) {
                fadeInUp(elements.content, { preset: 'card', delay: 0.3 })
            }
        }, 100)
    }

    return {
        // Basic animations
        fadeInUp,
        fadeInLeft,
        fadeInRight,
        scaleIn,
        staggerIn,
        animateCounter,
        revealIn,
        parallax,
        rotateIn,
        
        // Landing page helpers
        animateHeroSection,
        animateFeatureGrid,
        animatePricingCards,
        animateSectionContent,
        
        // Presets and utilities
        ANIMATION_PRESETS,
        TIMING,
        EASING,
        getPreset,
        applyPreset,
        
        // Control functions
        refreshScrollTrigger,
        killAllAnimations,
        gsap,
        ScrollTrigger
    };
}