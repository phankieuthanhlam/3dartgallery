# GSAP Scroll Animation Gallery with Tailwind CSS

A modern scroll-triggered animation gallery using GSAP and Tailwind CSS with smooth zoom, rotation, and parallax effects.

## Features

- 🎨 **Tailwind CSS** - Modern utility-first CSS framework
- 🚀 **GSAP ScrollTrigger** - Smooth scroll-based animations
- 🎬 **Multiple Animations**:
  - Canvas zoom effect (0.8 → 1.3 scale)
  - 360-degree rotation
  - Parallax layering
  - Section fade-in animations
- 📱 **Fully Responsive** - Mobile, tablet, and desktop optimized
- ⚡ **Performance Optimized** - GPU-accelerated transforms with `will-change`

## Project Structure

```
├── index.html           # Main HTML file
├── input.css           # Tailwind CSS source (with @tailwind directives)
├── styles.css          # Compiled Tailwind CSS (auto-generated)
├── script.js           # GSAP animation logic
├── tailwind.config.js  # Tailwind configuration
├── package.json        # Dependencies and scripts
└── README.md           # This file
```

## Installation & Setup

### Prerequisites
- Node.js 16+ or later

### Install Dependencies

```bash
npm install
```

This will install:
- **tailwindcss** - CSS framework
- **gsap** - Animation library (loaded from CDN in HTML)

## Development

### Watch Mode
Start the Tailwind CSS compiler in watch mode:

```bash
npm run dev
```

This command:
- Watches `input.css` for changes
- Compiles to `styles.css` automatically
- Continues running for live development

### Production Build
Create an optimized, minified CSS file:

```bash
npm run build
```

## How It Works

### Tailwind CSS Setup
- **input.css** - Contains Tailwind directives:
  - `@tailwind base` - Base styles
  - `@tailwind components` - Component classes (.gallery-wrapper, .spacer, etc.)
  - `@tailwind utilities` - Utility classes
  
- **styles.css** - Auto-generated compiled output (do not edit manually)

- **tailwind.config.js** - Configuration with custom theme colors and animations

### GSAP Animations
The project includes two types of animations:

1. **Load Animation** (`script.js:19-38`)
   - Canvas fades in and scales from 0.8 to 1
   - Entrance animation with rotation

2. **Scroll Timeline** (`script.js:40-80`)
   - Triggered when user scrolls
   - Canvas scales from 0.8 to 1.3
   - Canvas rotates 360 degrees
   - Inner layers parallax with opacity changes
   - Spacer sections fade in with staggered effects

## Customization

### Colors
Edit `tailwind.config.js` to customize colors:

```js
theme: {
  extend: {
    colors: {
      dark: {
        primary: '#000000',
        gallery: '#444444',
        // Add more colors
      }
    }
  }
}
```

### Animations
Add custom animations in `tailwind.config.js`:

```js
animation: {
  'custom': 'customKeyframe 1s ease-in-out',
},
keyframes: {
  customKeyframe: {
    'from': { /* ... */ },
    'to': { /* ... */ },
  }
}
```

### Styling Elements
Update component styles in `input.css` under `@layer components`:

```css
@layer components {
  .gallery-canvas {
    @apply block w-full h-full bg-black user-select-none;
    /* Custom CSS can still be used alongside Tailwind */
  }
}
```

## Browser Support

- Chrome/Edge 88+
- Firefox 87+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Performance Tips

1. **Use `will-change` wisely** - Already applied to animated elements
2. **GPU Acceleration** - GSAP automatically uses hardware acceleration for transforms
3. **Optimize Canvas** - Reduce canvas resolution on mobile if needed
4. **Lazy Load** - Consider lazy loading spacer content for large pages

## Troubleshooting

### Styles not updating?
- Ensure `npm run dev` is running
- Check that you're editing `input.css`, not `styles.css`
- Clear browser cache (Ctrl+Shift+Delete)

### Animations not working?
- Check browser console for GSAP errors
- Ensure JavaScript is enabled
- Verify GSAP CDN is loading (check Network tab)

### Tailwind classes not working?
- Add the selector to `content` array in `tailwind.config.js`
- Run `npm run build` after config changes
- Ensure the file is in the `content` paths

## API Reference

### GSAP Methods Used

- `gsap.registerPlugin()` - Register ScrollTrigger plugin
- `gsap.timeline()` - Create animation timeline
- `gsap.from()` - Animate from values
- `gsap.to()` - Animate to values
- `ScrollTrigger` - Trigger animations on scroll

See [GSAP Documentation](https://greensock.com/docs/v3/GSAP) for more details.

## License

MIT

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [GSAP Documentation](https://greensock.com/docs)
- [ScrollTrigger Plugin](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
