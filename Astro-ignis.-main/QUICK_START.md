# ASTRO-IGNIS Quick Start Guide

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:5173` to see your app.

---

## Using Components

### Import Components

```jsx
import { 
  Button, 
  Card, 
  Badge, 
  AnimatedCounter,
  GlowBox,
  LoadingSpinner,
  Tooltip,
  DataDisplay
} from './components';
```

### Quick Examples

#### Button
```jsx
<Button variant="primary" size="md">Click Me</Button>
<Button variant="danger">Delete</Button>
<Button variant="ghost">Cancel</Button>
```

#### Card
```jsx
<Card title="System Status" glow="cyan">
  <p>Everything is running smoothly!</p>
</Card>
```

#### Badge
```jsx
<Badge variant="success">ONLINE</Badge>
<Badge variant="warning">ALERT</Badge>
```

#### Animated Counter
```jsx
<AnimatedCounter value={2847} suffix=" events" />
```

#### GlowBox
```jsx
<GlowBox color="cyan" animated={true}>
  Important data here
</GlowBox>
```

#### Loading Spinner
```jsx
<LoadingSpinner size="md" message="Loading..." />
```

#### Tooltip
```jsx
<Tooltip text="Click to continue" position="top">
  <Button>Hover me</Button>
</Tooltip>
```

#### DataDisplay
```jsx
<DataDisplay 
  label="System Status"
  value={99.8}
  unit="%"
  status="success"
/>
```

---

## Customizing Colors

### CSS Variables (in index.css)

```css
:root {
  --color-cyan-bright: #00d9ff;
  --color-magenta: #ff00ff;
  --color-purple-electric: #9d4edd;
  --color-green-neon: #00ff88;
}
```

### Using in CSS

```css
.my-element {
  color: var(--color-cyan-bright);
  box-shadow: 0 0 20px rgba(0, 217, 255, 0.3);
}
```

### Using in Components

```jsx
<div style={{ color: 'var(--color-cyan-bright)' }}>
  Cyan text
</div>
```

---

## Common Patterns

### Dashboard Panel

```jsx
<article className="panel">
  <div className="panel-header">
    <h3>Panel Title</h3>
    <span className="chip">LABEL</span>
  </div>
  <div className="panel-content">
    {/* Content here */}
  </div>
</article>
```

### Data Container

```jsx
<Card title="Metrics" glow="cyan">
  <div className="space-y-4">
    <DataDisplay label="Temp" value={37.8} unit="°C" />
    <DataDisplay label="HR" value={72} unit="bpm" />
    <Badge variant="success">Nominal</Badge>
  </div>
</Card>
```

### Status Grid

```jsx
<div className="grid grid-cols-3 gap-4">
  <GlowBox color="cyan">
    <h3>System 1</h3>
    <Badge variant="success">Online</Badge>
  </GlowBox>
  <GlowBox color="magenta">
    <h3>System 2</h3>
    <Badge variant="warning">Alert</Badge>
  </GlowBox>
  <GlowBox color="purple">
    <h3>System 3</h3>
    <Badge variant="critical">Offline</Badge>
  </GlowBox>
</div>
```

---

## Sidebar Navigation

The sidebar automatically integrates with React Router.

```jsx
// Navigation items are defined in Sidebar.jsx
const navigationItems = [
  { path: '/', label: 'HOME', icon: '◆' },
  { path: '/health', label: 'HEALTH', icon: '♡' },
  { path: '/equipment', label: 'EQUIPMENT', icon: '⚙' },
  // ... more items
];
```

To add new navigation items:
1. Add item to `navigationItems` array in `Sidebar.jsx`
2. Create corresponding route in `App.jsx`
3. Style updates in `Sidebar.css`

---

## Animation Classes

### Apply to any element

```jsx
// Pulsing glow
<div className="animate-hologram">Glowing text</div>

// Data stream effect
<div className="animate-data-stream">Flowing content</div>

// Quantum pulse
<div className="animate-quantum">Pulsing box</div>

// Warp tunnel
<div className="animate-warp">Spinning tunnel</div>

// Aurora wave
<div className="animate-aurora">Wave effect</div>
```

### Gradient effects

```jsx
<div className="gradient-cyan-to-purple">
  Gradient background
</div>

<div className="gradient-magenta-to-cyan">
  Magenta to cyan
</div>
```

### Glass morphism

```jsx
<div className="glass">
  Glassmorphic container
</div>

<div className="glass-lg">
  With strong blur
</div>
```

---

## Responsive Design

### Tailwind Responsive Classes

```jsx
<div className="grid grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4">
  {/* Responsive grid */}
</div>
```

### Custom Media Queries

```css
@media (max-width: 768px) {
  .my-component {
    /* Mobile styles */
  }
}
```

---

## Performance Tips

1. **Use CSS animations** instead of JS when possible
2. **Lazy load** heavy components
3. **Memoize** frequently rendered components
4. **Avoid** multiple backdrop-filters
5. **Use `will-change`** sparingly
6. **Optimize** image backgrounds
7. **Code split** routes with React.lazy()

---

## Accessibility

All components are accessible by default:

- ✓ Semantic HTML
- ✓ ARIA labels
- ✓ Keyboard navigation
- ✓ Color contrast (WCAG AA)
- ✓ Focus states
- ✓ Motion preferences

### Testing

```bash
# Lighthouse audit
npm run build && npx serve dist
```

---

## Troubleshooting

### Components not showing
- Check imports in `src/components/index.js`
- Verify component file exists
- Check CSS file is imported

### Styles not applying
- Clear cache: `Ctrl+Shift+Delete` (Chrome)
- Rebuild: `npm run dev`
- Check CSS class names
- Verify Tailwind config

### Animations not smooth
- Check for `transform` and `opacity` usage
- Avoid animating `width` and `height`
- Use `will-change: transform`
- Test on lower-end devices

### Colors not appearing
- Check CSS variables are defined
- Verify color value syntax
- Use DevTools color picker
- Check transparency values

---

## File Locations

```
src/
├── components/          # Reusable components
├── styles/             # Theme CSS
├── AllComponents/      # Page components
├── App.jsx             # Main router
├── App.css             # Layout styles
├── index.css           # Global theme
└── main.jsx            # Entry point
```

---

## Important CSS Files

| File | Purpose | Size |
|------|---------|------|
| `index.css` | Global theme, animations | 337+ lines |
| `styles/theme.css` | Advanced effects | 406 lines |
| `Sidebar.css` | Navigation styling | 288 lines |
| `Dashboard.css` | Panel styling | 223 lines |
| `components/*.css` | Component styles | ~800 lines total |

---

## Key Concepts

### CSS Variables
Custom properties for colors, shadows, and effects.

### Glassmorphism
Semi-transparent elements with backdrop blur.

### Neon Effects
Glowing text and borders with box-shadow.

### Animations
CSS keyframes for smooth, hardware-accelerated effects.

### Responsive Grid
CSS Grid with media queries for different screen sizes.

---

## Component Props

Every component accepts:
- `className` - Additional CSS classes
- `style` - Inline styles
- Standard HTML attributes

---

## Examples Repository

Check existing components in:
- `src/AllComponents/Dashboard/` - Dashboard panels
- `src/AllComponents/Sidebar.jsx` - Navigation
- Component files in `src/components/`

---

## Need More Help?

1. **Design Questions** → `DESIGN_SYSTEM.md`
2. **Component Usage** → `COMPONENT_REFERENCE.md`
3. **Implementation Details** → `UI_IMPLEMENTATION_SUMMARY.md`
4. **Code Examples** → Source files with comments

---

## Latest Updates

- ✓ Modern sidebar with collapsible design
- ✓ 8 reusable components
- ✓ Advanced animation library
- ✓ Responsive dashboard
- ✓ Comprehensive documentation
- ✓ Accessibility support
- ✓ Performance optimization

---

**Version**: 1.0.0  
**Last Updated**: 2026-04-26  

Happy coding! 🚀
