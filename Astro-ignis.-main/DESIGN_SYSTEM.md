# ASTRO-IGNIS Design System

## Overview

The ASTRO-IGNIS design system is a comprehensive NASA-themed UI framework built on modern design principles with a focus on futuristic space aesthetics. It combines glassmorphism, neon effects, and advanced animations to create an immersive user experience.

## Color Palette

### Primary Colors
- **Deep Space Black**: `#0a0e27` - Main background
- **Space Dark**: `#1a1f3a` - Secondary background
- **Space Medium**: `#2d3561` - Tertiary background

### Accent Colors (Neon)
- **Cyan Bright**: `#00d9ff` - Primary accent
- **Cyan Glow**: `#06e1ff` - Hover state
- **Magenta**: `#ff00ff` - Secondary accent
- **Purple Electric**: `#9d4edd` - Tertiary accent
- **Green Neon**: `#00ff88` - Success state
- **Yellow Gold**: `#ffd700` - Warning state
- **Red Danger**: `#ff0055` - Critical state

## Typography

### Font Families
- **Headings**: Orbitron (Space Mono fallback)
- **Body**: Inter (System fonts fallback)
- **Monospace**: Space Mono or Courier

### Font Sizes
- **H1**: 2.5rem (40px)
- **H2**: 2rem (32px)
- **H3**: 1.5rem (24px)
- **H4**: 1.25rem (20px)
- **Body**: 0.95rem (15px)
- **Small**: 0.85rem (13px)
- **Tiny**: 0.75rem (12px)

### Letter Spacing
- Standard: 0.05em
- Large: 0.1em (titles)
- Extra: 0.15em (headers)

## Spacing Scale

Based on 4px unit:
- xs: 4px (0.25rem)
- sm: 8px (0.5rem)
- md: 12px (0.75rem)
- base: 16px (1rem)
- lg: 20px (1.25rem)
- xl: 24px (1.5rem)
- 2xl: 32px (2rem)
- 3xl: 40px (2.5rem)

## Components

### Button
Variants: primary, secondary, danger, ghost, success

```jsx
<Button variant="primary" size="md">Click Me</Button>
```

**Variants**:
- `primary`: Cyan gradient with glow
- `secondary`: Cyan with transparency
- `danger`: Red gradient for destructive actions
- `ghost`: Transparent with border
- `success`: Green gradient for confirmations

**Sizes**:
- `sm`: 0.5rem padding
- `md`: 0.75rem padding (default)
- `lg`: 1rem padding

### Card
Glassmorphic container with customizable glow

```jsx
<Card title="Title" glow="cyan">Content</Card>
```

**Glow Variants**: cyan, magenta, purple, green

### Badge
Status indicators and labels

```jsx
<Badge variant="success" size="md">ONLINE</Badge>
```

**Variants**: primary, success, danger, warning, purple
**Sizes**: sm, md, lg

### AnimatedCounter
Number animation component

```jsx
<AnimatedCounter value={2847} suffix="ms" duration={1500} />
```

### GlowBox
Container with customizable neon effects

```jsx
<GlowBox color="cyan" intensity="high" animated={true}>
  Content
</GlowBox>
```

**Colors**: cyan, magenta, purple, green
**Intensity**: low, medium, high

### LoadingSpinner
Animated loading state

```jsx
<LoadingSpinner size="md" color="cyan" message="Loading..." />
```

**Sizes**: sm, md, lg
**Colors**: cyan (default), magenta, green

### Tooltip
Hover information component

```jsx
<Tooltip text="Help text" position="top">
  <span>Hover me</span>
</Tooltip>
```

**Positions**: top, bottom, left, right

### DataDisplay
Data value presentation with status

```jsx
<DataDisplay 
  label="Temperature" 
  value={37.8} 
  unit="°C" 
  status="normal"
  icon="🌡️"
/>
```

**Status**: normal, warning, critical, success

## Effects & Animations

### Global Animations
- `glow-pulse`: Pulsing glow effect
- `neon-border-glow`: Animated neon border
- `scan-line`: Horizontal scan line
- `hologram-flicker`: Holographic flicker
- `float`: Vertical floating motion
- `slide-in-right`: Slide in from right
- `slide-in-left`: Slide in from left
- `fade-in`: Fade in animation
- `orbit`: Circular orbit motion
- `particle-float`: Floating particle effect

### Glassmorphism
```css
.glass-effect {
  background: rgba(26, 31, 58, 0.4);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 217, 255, 0.2);
}
```

### Shadow System
```css
--shadow-glow-cyan: 0 0 20px rgba(0, 217, 255, 0.5), 0 0 40px rgba(0, 217, 255, 0.3);
--shadow-glow-magenta: 0 0 20px rgba(255, 0, 255, 0.5), 0 0 40px rgba(255, 0, 255, 0.3);
--shadow-deep: 0 20px 60px rgba(0, 0, 0, 0.8);
```

## Navigation

### Sidebar
- Collapsible navigation with animated icons
- Active state indicators with glow effects
- Status indicator at bottom
- Smooth transitions and hover effects

**Sidebar States**:
- Open: Full width (280px) with labels
- Closed: Compact width (80px) icons only

## Dashboard

### Panel System
- 3-column responsive grid
- Glassmorphic backgrounds
- Animated gradient borders
- Hover lift effect with glow

### Responsive Breakpoints
- Desktop: 3-column grid
- Tablet (≤1400px): 2-column grid
- Mobile (≤768px): 1-column grid

## CSS Utilities

### Glow Effects
- `.glow-text`: Text with pulsing glow
- `.neon-border`: Animated neon border
- `.shadow-glow`: Cyan glow shadow
- `.shadow-glow-magenta`: Magenta glow
- `.shadow-glow-purple`: Purple glow
- `.hover-glow`: Hover glow effect

### Transitions
- `.transition-smooth`: Smooth 300ms transition
- `.hover-glow:hover`: Enhanced hover effect

### Text Colors
- `.text-cyan`: Cyan text
- `.text-magenta`: Magenta text
- `.text-purple`: Purple text
- `.text-green`: Green text

## Best Practices

### Do's
✓ Use semantic colors (cyan for primary, red for danger)
✓ Maintain consistent spacing using the 4px scale
✓ Use glassmorphism for layered interfaces
✓ Apply animations sparingly for performance
✓ Test color contrast for accessibility
✓ Use neon glows for important interactive elements

### Don'ts
✗ Don't mix too many neon colors
✗ Don't apply animations to everything
✗ Don't use low contrast text
✗ Don't ignore accessibility (reduced motion preferences)
✗ Don't break the 3-5 color rule

## Performance Considerations

- Use CSS animations instead of JavaScript when possible
- Apply `will-change` to animated elements
- Use `transform` and `opacity` for smooth animations
- Lazy load heavy components
- Optimize backdrop-filter usage
- Use `prefers-reduced-motion` media query

## Browser Support

- Chrome/Edge 80+
- Firefox 75+
- Safari 13+
- Mobile browsers with CSS Grid and Backdrop Filter support

## Customization

### Global Variables
All theme colors and effects can be customized via CSS variables in `:root`:

```css
:root {
  --color-cyan-bright: #00d9ff;
  --color-magenta: #ff00ff;
  --shadow-glow-cyan: 0 0 20px rgba(0, 217, 255, 0.5);
}
```

### Adding New Colors
1. Add to CSS variables
2. Create corresponding Tailwind utilities
3. Create `.neon-glow-[color]` class
4. Document in design system

## File Structure

```
src/
├── components/
│   ├── Button.jsx/css
│   ├── Card.jsx/css
│   ├── Badge.jsx/css
│   ├── AnimatedCounter.jsx/css
│   ├── GlowBox.jsx/css
│   ├── LoadingSpinner.jsx/css
│   ├── Tooltip.jsx/css
│   ├── DataDisplay.jsx/css
│   └── index.js
├── styles/
│   └── theme.css
├── AllComponents/
│   ├── Sidebar.jsx/css
│   ├── Dashboard/
│   └── [other modules]
└── index.css
```

## Future Enhancements

- [ ] Dark/Light mode toggle
- [ ] Custom theme builder
- [ ] Accessibility audit
- [ ] Performance optimization
- [ ] Animation library expansion
- [ ] Component storybook
- [ ] E2E testing suite

---

**Version**: 1.0.0  
**Last Updated**: 2026-04-26  
**Design System Lead**: ASTRO-IGNIS Team
