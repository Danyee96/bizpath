# Logo Component Usage Examples

The Logo component has been updated to support adjustable sizing through props. Here are examples of how to use it:

## Basic Usage (Default Size)
```vue
<Logo />
```
This will render the logo at the default size: 193x87 pixels.

## Custom Size with Width and Height Props
```vue
<!-- Small logo for buttons or icons -->
<Logo :width="24" :height="24" />

<!-- Medium logo for navigation -->
<Logo :width="96" :height="43" />

<!-- Large logo for headers -->
<Logo :width="193" :height="87" />

<!-- Extra large logo for landing pages -->
<Logo :width="386" :height="174" />
```

## Responsive Sizing with CSS Classes
```vue
<!-- Using Tailwind classes for responsive sizing -->
<Logo class="w-6 h-auto" />
<Logo class="w-12 h-auto" />
<Logo class="w-24 h-auto" />

<!-- Responsive sizing based on screen size -->
<Logo class="w-8 md:w-16 lg:w-24 h-auto" />
```

## Dynamic Sizing Based on State
```vue
<!-- In DashboardSidebar.vue -->
<Logo 
  :width="menuState === 'collapsed' ? 24 : 160"
  :height="menuState === 'collapsed' ? 24 : 72"
/>

<!-- Based on menu mode -->
<Logo 
  :width="calculatedMenuMode === 'horizontal' ? 96 : 160"
  :height="calculatedMenuMode === 'horizontal' ? 43 : 72"
/>
```

## Combined Props and Classes
```vue
<!-- Set base size with props, add responsive classes -->
<Logo 
  :width="48" 
  :height="22" 
  class="max-w-full mx-auto transition-all duration-300" 
/>
```

## Common Use Cases

### Sidebar Logo (Dynamic)
- **Collapsed**: 24x24 (square for icon)
- **Expanded**: 160x72 (full logo)

### Navigation Logo
- **Horizontal Menu**: 96x43 (medium size)
- **Standard**: 160x72 (default size)

### Button/Icon Logo
- **Small**: 24x24
- **Medium**: 32x32

### Header Logo
- **Default**: 193x87
- **Large**: 386x174 (original SVG size)

## Features

1. **Responsive**: The SVG automatically maintains aspect ratio
2. **Flexible**: Accepts both string and number values for width/height
3. **CSS Compatible**: Works with Tailwind classes and custom CSS
4. **Accessible**: Maintains proper SVG structure for screen readers
5. **Performance**: Vector-based, scales without quality loss

## Migration from Image Assets

If you were previously using PNG/JPG logo images, you can replace them with the SVG Logo component:

```vue
<!-- Old way with images -->
<img :src="isCollapsed ? faviconLogo : fullLogo" class="h-10 w-auto" />

<!-- New way with SVG component -->
<Logo :width="isCollapsed ? 24 : 160" :height="isCollapsed ? 24 : 72" />
```

Benefits of the SVG approach:
- Perfect scaling at any size
- Better performance (no HTTP requests)
- Smaller file size
- Better for dark/light theme adaptation
- More control over styling