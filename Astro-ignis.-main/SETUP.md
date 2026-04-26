# ASTRO-IGNIS - Setup & Getting Started

## Project Overview

ASTRO-IGNIS is a modern NASA space-themed mission control dashboard built with:
- **React 19** - Latest React with modern features
- **Vite 7** - Lightning-fast development and build
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx/css
│   ├── Card.jsx/css
│   ├── Badge.jsx/css
│   ├── GlowBox.jsx/css
│   ├── AnimatedCounter.jsx/css
│   ├── LoadingSpinner.jsx/css
│   ├── Tooltip.jsx/css
│   └── DataDisplay.jsx/css
├── styles/
│   ├── globals.css      # Global theme variables and base styles
│   └── welcome.css      # Welcome page styles
├── pages/
│   └── Welcome.jsx      # Landing page
├── AllComponents/       # Original app components
│   ├── Sidebar.jsx/css  # Navigation sidebar
│   ├── Dashboard/       # Main dashboard
│   ├── HealthComponenets/
│   ├── SpaveNova/
│   └── ... other modules
├── App.jsx             # Main app component
├── App.css             # App layout styles
├── index.css           # CSS imports
└── main.jsx            # React entry point
```

## CSS Architecture

### Global CSS Variables

All colors, spacing, and timing are defined as CSS variables in `src/styles/globals.css`:

```css
:root {
  /* Colors */
  --color-cyan: #00d9ff;
  --color-magenta: #ff00ff;
  --color-purple: #9d4edd;
  
  /* Spacing (4px base unit) */
  --spacing-xs: 0.25rem;    /* 4px */
  --spacing-sm: 0.5rem;     /* 8px */
  --spacing-md: 1rem;       /* 16px */
  --spacing-lg: 1.5rem;     /* 24px */
  
  /* Timing */
  --duration-base: 300ms;
  --easing-standard: cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Using CSS Variables

Always use variables for consistency:

```css
.my-component {
  padding: var(--spacing-lg);
  color: var(--color-cyan);
  transition: all var(--duration-base) var(--easing-standard);
}
```

## Customization

### Change Theme Colors

Edit `src/styles/globals.css` and update the color variables:

```css
:root {
  --color-cyan: #00d9ff;      /* Change this */
  --color-magenta: #ff00ff;   /* And this */
  /* etc... */
}
```

All components automatically use the new colors.

### Add New Components

1. Create component file: `src/components/MyComponent.jsx`
2. Create styles file: `src/components/MyComponent.css`
3. Export from index: `export { default as MyComponent } from './MyComponent';`

Example component:

```jsx
import React from 'react';
import './MyComponent.css';

export default function MyComponent({ children, variant = 'primary' }) {
  return (
    <div className={`my-component my-component-${variant}`}>
      {children}
    </div>
  );
}
```

Styles:

```css
.my-component {
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  transition: all var(--duration-base) var(--easing-standard);
}

.my-component-primary {
  background: rgba(0, 217, 255, 0.1);
  border: 1px solid var(--color-cyan);
}
```

### Add New Pages

1. Create page component: `src/pages/MyPage.jsx`
2. Create styles (optional): `src/pages/MyPage.css`
3. Add route in `src/App.jsx`:

```jsx
import MyPage from './pages/MyPage';

export default function App() {
  return (
    <Routes>
      <Route path="/mypage" element={<MyPage />} />
      {/* ... */}
    </Routes>
  );
}
```

## Running the Project

### Development

```bash
npm run dev
```

Starts Vite dev server at `http://localhost:5173/`
- Hot reload on file changes
- Fast startup and build

### Production Build

```bash
npm run build
```

Creates optimized production build in `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

Locally preview the production build before deployment.

## Available Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## Components Reference

### Button
```jsx
<Button variant="primary|secondary|danger|ghost|success" size="sm|md|lg" disabled>
  Click Me
</Button>
```

### Card
```jsx
<Card>
  <h3 className="card-title">Title</h3>
  <div className="card-content">Content</div>
</Card>
```

### Badge
```jsx
<Badge variant="primary|success|danger|warning|purple" size="sm|md|lg">
  Status
</Badge>
```

### GlowBox
```jsx
<GlowBox color="cyan|magenta|purple|green" intensity="low|medium|high" animated>
  Content
</GlowBox>
```

### AnimatedCounter
```jsx
<AnimatedCounter value={1234} prefix="$" suffix=" items" duration={2000} />
```

## Performance Tips

1. **Use CSS Variables** - Easier to theme and maintain
2. **Lazy Load Routes** - Code split pages with React.lazy()
3. **Optimize Images** - Use modern formats (WebP)
4. **Minimize JS** - Keep components focused and small
5. **Use Production Build** - For deployment

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Deploy to Vercel

```bash
npm run build
git push  # Vercel auto-deploys
```

### Deploy Elsewhere

1. Run `npm run build`
2. Upload `dist/` folder to your hosting
3. Configure server to route to `index.html`

## Troubleshooting

### Dev server not starting?
```bash
# Kill any existing Vite processes
pkill -f vite
# Restart
npm run dev
```

### Styles not applying?
- Check CSS is imported in component
- Verify CSS file path is correct
- Clear browser cache (Ctrl+Shift+Delete)

### Component not rendering?
- Check component is exported correctly
- Verify import path is correct
- Check browser console for errors

## Next Steps

1. Explore components in `src/components/`
2. Customize colors in `src/styles/globals.css`
3. Add your own pages in `src/pages/`
4. Build amazing features!

---

**Happy Coding! 🚀**
