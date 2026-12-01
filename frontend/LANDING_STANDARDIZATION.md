# Landing Page Standardization System

This document outlines the comprehensive standardization system for landing pages. All styles, animations, and components follow consistent patterns that can be easily maintained and updated from a central location.

## 📋 Quick Reference

### Section Classes
- `.landing-section` - Base section with standard padding (5rem 0)
- `.landing-section-sm` - Small section (3rem 0)
- `.landing-section-lg` - Large section (8rem 0)
- `.landing-section-xl` - Extra large section (10rem 0)

### Container Classes
- `.landing-container` - Standard container (max-width: 1200px)
- `.landing-container-sm` - Small container (max-width: 800px)
- `.landing-container-lg` - Large container (max-width: 1400px)
- `.landing-container-full` - Full width container

### Hero Sections
- `.landing-hero` - Full hero section with centering
- `.landing-hero-content` - Hero content wrapper
- `.landing-hero-title` - Responsive hero title
- `.landing-hero-description` - Hero description text
- `.landing-hero-actions` - Button container

### Grid System
- `.landing-grid` - Base grid
- `.landing-grid-1` to `.landing-grid-4` - Fixed columns
- `.landing-grid-auto` - Auto-fit columns (min 300px)
- `.landing-grid-gap-sm/lg/xl` - Gap variations

### Card System
- `.landing-card` - Standard card with hover effects
- `.landing-card-sm/lg` - Size variations
- `.landing-card-glass` - Glassmorphism effect
- `.landing-card-featured` - Featured card with accent

### Typography
- `.landing-title` - Section titles
- `.landing-title-sm/lg` - Size variations
- `.landing-description` - Description text
- `.landing-subtitle` - Subtitle text

## 🎨 Component Patterns

### Feature Cards
```html
<div class="landing-feature">
    <div class="landing-feature-icon">
        <i class="pi pi-star"></i>
    </div>
    <h3 class="landing-feature-title">Feature Title</h3>
    <p class="landing-feature-description">Feature description</p>
</div>
```

### Pricing Cards
```html
<div class="landing-pricing">
    <div class="landing-pricing-badge">Popular</div>
    <div class="landing-pricing-price">$29</div>
    <div class="landing-pricing-period">per month</div>
    <!-- Features list -->
</div>
```

### Trust Indicators
```html
<div class="landing-trust">
    <p class="landing-trust-text">Trusted by 10,000+ businesses</p>
    <div class="landing-trust-rating">
        <i class="pi pi-star-fill"></i>
        <!-- Rating stars -->
    </div>
</div>
```

## 🎬 Animation System

### Animation Presets
Available presets in `useScrollAnimation`:
- `hero` - Hero section animations (slow, dramatic)
- `card` - Card animations (medium speed)
- `text` - Text animations (fast, subtle)
- `button` - Button animations (bouncy)
- `icon` - Icon animations (bouncy scale)
- `feature` - Feature grid animations
- `pricing` - Pricing card animations

### Usage Examples

#### Basic Animation with Preset
```javascript
const { fadeInUp } = useScrollAnimation()

onMounted(() => {
    fadeInUp('.my-element', { preset: 'card' })
})
```

#### Hero Section Animation (Automated)
```javascript
const { animateHeroSection } = useScrollAnimation()

onMounted(() => {
    animateHeroSection('.my-hero-container')
})
```

#### Feature Grid Animation
```javascript
const { animateFeatureGrid } = useScrollAnimation()

onMounted(() => {
    animateFeatureGrid('.features-section')
})
```

#### Custom Animation with Preset Override
```javascript
fadeInUp('.element', { 
    preset: 'card',
    delay: 0.5,  // Override preset delay
    duration: 1.2 // Override preset duration
})
```

## 🎯 Standard Patterns

### Hero Section Template
```html
<div class="landing-hero">
    <div class="landing-container">
        <div class="landing-hero-content">
            <div class="hero-badge"><!-- Badge component --></div>
            <h1 class="hero-title landing-hero-title">
                <span>Main Title</span>
                <span class="landing-gradient-text">Gradient Text</span>
            </h1>
            <p class="hero-description landing-hero-description">Description</p>
            <div class="hero-actions landing-hero-actions">
                <button class="hero-cta-primary btn btn-primary btn-xl">Primary CTA</button>
                <button class="hero-cta-secondary btn btn-secondary btn-xl">Secondary CTA</button>
            </div>
            <div class="hero-trust landing-trust"><!-- Trust indicators --></div>
        </div>
    </div>
</div>
```

### Feature Section Template
```html
<div class="landing-section">
    <div class="landing-container">
        <div class="landing-grid landing-grid-2 landing-grid-gap-lg">
            <div class="feature-content">
                <h2 class="landing-title">Feature Title</h2>
                <p class="landing-description">Feature description</p>
                <ul class="landing-space-y-3">
                    <li>Feature point 1</li>
                    <li>Feature point 2</li>
                </ul>
                <div class="flex gap-4 mt-6">
                    <button class="btn btn-primary">Get Started</button>
                </div>
            </div>
            <div class="feature-image">
                <div class="landing-card-glass">
                    <img src="..." alt="..." class="landing-brand-shadow-lg">
                </div>
            </div>
        </div>
    </div>
</div>
```

### Pricing Section Template
```html
<div class="landing-section">
    <div class="landing-container">
        <h2 class="landing-title landing-text-center">Pricing Plans</h2>
        <p class="landing-description landing-text-center">Choose the right plan</p>
        <div class="landing-grid landing-grid-auto">
            <div class="landing-pricing">
                <!-- Pricing card content -->
            </div>
        </div>
    </div>
</div>
```

## 🔧 Maintenance

### Adding New Styles
1. **Always add to AppConfig.vue** - Never create component-specific styles
2. **Follow naming convention** - Use `landing-` prefix for all classes
3. **Use CSS variables** - Reference theme variables for colors
4. **Test dark mode** - Ensure styles work in both themes

### Animation Updates
1. **Modify presets** - Update `ANIMATION_PRESETS` in `useScrollAnimation.js`
2. **Add new helpers** - Create new animation functions for complex patterns
3. **Update timing** - Modify `TIMING` object for global changes

### Theme Changes
All theme-related changes should be made in AppConfig.vue CSS variables:
- `--brand-primary-*` for primary colors
- `--landing-*` for landing-specific variables
- `--theme-*` for general theme variables

## 📱 Responsive Design

All landing classes are responsive by default:
- Mobile-first approach
- Automatic grid collapse on small screens
- Responsive typography with `clamp()`
- Touch-friendly button sizes on mobile

## ✅ Benefits

1. **Consistency** - All pages follow the same patterns
2. **Maintainability** - One place to update styles
3. **Performance** - Optimized animations and reusable code
4. **Developer Experience** - Simple, predictable API
5. **Theme Support** - Automatic dark/light mode support
6. **Accessibility** - Built-in accessible patterns

## 🚀 Getting Started

1. Use standardized classes instead of custom CSS
2. Use animation presets instead of custom animations
3. Follow the template patterns for new sections
4. Test in both light and dark modes
5. Ensure responsive behavior on all devices

For any new requirements, extend the system in AppConfig.vue rather than creating component-specific styles.