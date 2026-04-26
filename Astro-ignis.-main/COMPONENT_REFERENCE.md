# ASTRO-IGNIS Component Reference Guide

## Quick Start

Import components from the components library:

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

---

## Button Component

The Button component provides multiple variants for different action types.

### Basic Usage

```jsx
<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>
```

### Variants

#### Primary Button
Used for main actions and CTAs.

```jsx
<Button variant="primary">Primary Action</Button>
```

Features:
- Cyan gradient background
- Glow effect on hover
- Elevated appearance
- Best for: Main CTAs, form submissions

#### Secondary Button
Used for secondary actions.

```jsx
<Button variant="secondary">Secondary Action</Button>
```

Features:
- Cyan transparent background
- Subtle glow effect
- Best for: Alternative actions, non-critical interactions

#### Danger Button
Used for destructive actions requiring confirmation.

```jsx
<Button variant="danger">Delete Item</Button>
```

Features:
- Red gradient background
- High visibility for destructive actions
- Best for: Delete, logout, critical operations

#### Ghost Button
Used for low-priority actions.

```jsx
<Button variant="ghost">Cancel</Button>
```

Features:
- Transparent background
- Border only styling
- Minimal visual weight
- Best for: Cancel, dismiss, escape actions

#### Success Button
Used to confirm successful actions.

```jsx
<Button variant="success">Confirm</Button>
```

Features:
- Green gradient background
- Success state indication
- Best for: Confirmations, successful submissions

### Sizes

```jsx
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | string | 'primary' | 'primary', 'secondary', 'danger', 'ghost', 'success' |
| size | string | 'md' | 'sm', 'md', 'lg' |
| disabled | boolean | false | Disable the button |
| onClick | function | - | Click handler |
| className | string | '' | Additional CSS classes |

---

## Card Component

Container component with glassmorphism effect.

### Basic Usage

```jsx
<Card title="System Status" glow="cyan">
  <p>Your system is online and running optimally.</p>
</Card>
```

### Glow Variants

```jsx
<Card glow="cyan">Cyan glow</Card>
<Card glow="magenta">Magenta glow</Card>
<Card glow="purple">Purple glow</Card>
<Card glow="green">Green glow</Card>
```

Each variant applies:
- Matching border color
- Corresponding glow effect
- Hover state enhancement

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| title | string | - | Card title (optional) |
| glow | string | 'cyan' | 'cyan', 'magenta', 'purple', 'green' |
| className | string | '' | Additional CSS classes |
| children | node | required | Card content |

---

## Badge Component

Status indicator and label component.

### Basic Usage

```jsx
<Badge variant="success" size="md">ONLINE</Badge>
```

### Variants

```jsx
<Badge variant="primary">Primary</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="danger">Danger</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="purple">Purple</Badge>
```

### Sizes

```jsx
<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>
```

### Animated Badge

```jsx
<Badge variant="success" className="pulse">ACTIVE</Badge>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | string | 'primary' | Status color variant |
| size | string | 'md' | 'sm', 'md', 'lg' |
| className | string | '' | Additional CSS classes |
| children | node | required | Badge content |

---

## AnimatedCounter Component

Animates numbers with optional units.

### Basic Usage

```jsx
<AnimatedCounter value={2847} suffix=" ms" duration={1500} />
```

### Examples

Temperature display:
```jsx
<AnimatedCounter 
  value={37.8} 
  unit="°C"
  prefix="Temp: "
  decimals={1}
/>
```

Distance counter:
```jsx
<AnimatedCounter 
  value={1500} 
  suffix=" km"
  duration={2000}
/>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | number | required | Value to animate to |
| duration | number | 1500 | Animation duration in ms |
| prefix | string | '' | Text before the number |
| suffix | string | '' | Text after the number |
| decimals | number | 0 | Decimal places to display |
| className | string | '' | Additional CSS classes |

---

## GlowBox Component

Container with customizable neon glow effects.

### Basic Usage

```jsx
<GlowBox color="cyan" intensity="medium" animated={true}>
  Important content
</GlowBox>
```

### Colors

```jsx
<GlowBox color="cyan">Cyan glow</GlowBox>
<GlowBox color="magenta">Magenta glow</GlowBox>
<GlowBox color="purple">Purple glow</GlowBox>
<GlowBox color="green">Green glow</GlowBox>
```

### Intensity Levels

```jsx
<GlowBox intensity="low">Subtle</GlowBox>
<GlowBox intensity="medium">Medium</GlowBox>
<GlowBox intensity="high">Intense</GlowBox>
```

### Animation Control

```jsx
<GlowBox animated={true}>Pulsing glow</GlowBox>
<GlowBox animated={false}>Static glow</GlowBox>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| color | string | 'cyan' | 'cyan', 'magenta', 'purple', 'green' |
| intensity | string | 'medium' | 'low', 'medium', 'high' |
| animated | boolean | true | Enable pulsing animation |
| className | string | '' | Additional CSS classes |
| children | node | required | Box content |

---

## LoadingSpinner Component

Animated loading indicator.

### Basic Usage

```jsx
<LoadingSpinner size="md" color="cyan" message="Loading data..." />
```

### Sizes

```jsx
<LoadingSpinner size="sm">Small spinner</LoadingSpinner>
<LoadingSpinner size="md">Medium spinner</LoadingSpinner>
<LoadingSpinner size="lg">Large spinner</LoadingSpinner>
```

### Colors

```jsx
<LoadingSpinner color="cyan">Cyan spinner</LoadingSpinner>
<LoadingSpinner color="magenta">Magenta spinner</LoadingSpinner>
<LoadingSpinner color="green">Green spinner</LoadingSpinner>
```

### With Message

```jsx
<LoadingSpinner 
  message="Initializing systems..."
  size="lg"
  color="cyan"
/>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| size | string | 'md' | 'sm', 'md', 'lg' |
| color | string | 'cyan' | 'cyan', 'magenta', 'green' |
| message | string | '' | Loading message to display |
| className | string | '' | Additional CSS classes |

---

## Tooltip Component

Hover-triggered information display.

### Basic Usage

```jsx
<Tooltip text="Click to proceed" position="top">
  <Button>Hover for help</Button>
</Tooltip>
```

### Positions

```jsx
<Tooltip text="Help" position="top">Top</Tooltip>
<Tooltip text="Help" position="bottom">Bottom</Tooltip>
<Tooltip text="Help" position="left">Left</Tooltip>
<Tooltip text="Help" position="right">Right</Tooltip>
```

### With Icons

```jsx
<Tooltip text="System Online">
  <span className="status-indicator">●</span>
</Tooltip>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| text | string | required | Tooltip content |
| position | string | 'top' | 'top', 'bottom', 'left', 'right' |
| delay | number | 0 | Delay in ms |
| className | string | '' | Additional CSS classes |
| children | node | required | Trigger element |

---

## DataDisplay Component

Status-aware data value presentation.

### Basic Usage

```jsx
<DataDisplay 
  label="System Status" 
  value={99.8}
  unit="%"
  status="success"
  icon="✓"
/>
```

### Status Types

```jsx
<DataDisplay 
  label="Normal" 
  value={42}
  status="normal"
  icon="◆"
/>

<DataDisplay 
  label="Warning" 
  value={85}
  status="warning"
  icon="⚠"
/>

<DataDisplay 
  label="Critical" 
  value={98}
  status="critical"
  icon="✕"
/>

<DataDisplay 
  label="Success" 
  value={100}
  status="success"
  icon="✓"
/>
```

### Animated Values

```jsx
<DataDisplay 
  label="Uptime" 
  value={2847}
  unit=" hours"
  animated={true}
/>

<DataDisplay 
  label="Static Value" 
  value="ONLINE"
  animated={false}
/>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| label | string | required | Data label |
| value | number/string | required | Data value |
| unit | string | '' | Unit of measurement |
| status | string | 'normal' | 'normal', 'warning', 'critical', 'success' |
| icon | string | '◆' | Icon/symbol to display |
| animated | boolean | true | Animate number values |
| className | string | '' | Additional CSS classes |

---

## Sidebar Navigation

Collapsible navigation sidebar with icons.

### Features

- Toggle between full and compact view
- Icon support for each navigation item
- Active state highlighting
- Status indicator at bottom
- Smooth animations

### Structure

```jsx
{
  path: '/route',
  label: 'NAVIGATION LABEL',
  icon: '◆'
}
```

### CSS Classes

- `.sidebar`: Main container
- `.sidebar-header`: Header with logo
- `.sidebar-nav`: Navigation list
- `.nav-link`: Navigation item link
- `.nav-link.active`: Active state
- `.sidebar-footer`: Status footer

---

## Dashboard Grid System

The dashboard uses a responsive CSS Grid layout.

### Breakpoints

- **Desktop**: 3-column grid (3 panels per row)
- **Tablet**: 2-column grid (2 panels per row)  
- **Mobile**: 1-column grid (1 panel per row)

### Panel Structure

```jsx
<article className="panel">
  <div className="panel-header">
    <h3>Panel Title</h3>
    <span className="chip">LABEL</span>
  </div>
  <div className="panel-content">
    {/* Content goes here */}
  </div>
</article>
```

### Chip Styling

Status chips within panels:
- Cyan background with glow
- Uppercase labels
- Hover scaling effect

---

## Usage Examples

### Dashboard with Status Cards

```jsx
<div className="grid grid-cols-3 gap-4">
  <Card title="System 1" glow="cyan">
    <DataDisplay label="Status" value="Online" status="success" />
  </Card>
  
  <Card title="System 2" glow="magenta">
    <DataDisplay label="Status" value="Warning" status="warning" />
  </Card>
  
  <Card title="System 3" glow="purple">
    <DataDisplay label="Status" value="Critical" status="critical" />
  </Card>
</div>
```

### Form with Validation

```jsx
<Card title="Configuration">
  <form>
    <input type="text" placeholder="Enter value" />
    <Button variant="primary" size="md">
      Submit
    </Button>
  </form>
</Card>
```

### Data Monitoring Panel

```jsx
<GlowBox color="cyan">
  <div className="space-y-4">
    <AnimatedCounter value={2847} suffix=" events" />
    <Badge variant="success">ACTIVE</Badge>
    <Tooltip text="Real-time monitoring">
      <span>◆ Online</span>
    </Tooltip>
  </div>
</GlowBox>
```

---

## Accessibility

All components are built with accessibility in mind:

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Color contrast compliance
- Focus visible states
- Motion preferences respected

### Reduced Motion

Components automatically respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Performance Tips

1. **Use CSS animations** over JavaScript
2. **Lazy load** components when possible
3. **Memoize** frequently re-rendered components
4. **Limit backdrop filters** - they're GPU intensive
5. **Use `will-change` sparingly** on animated elements
6. **Optimize images** in background effects
7. **Bundle split** components for code splitting

---

## Browser Compatibility

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 80+ | ✓ Full |
| Firefox | 75+ | ✓ Full |
| Safari | 13+ | ✓ Full |
| Edge | 80+ | ✓ Full |
| Mobile | Latest | ✓ Good |

---

**Last Updated**: 2026-04-26  
**Component Library Version**: 1.0.0
