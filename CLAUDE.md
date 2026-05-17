# CapMidia Bootcamp Landing Page

## Project Overview
Landing page for a video editing bootcamp in Luanda, Angola. Built with vanilla HTML, CSS, and JavaScript — no frameworks or build tools.

## Tech Stack
- **HTML5** — semantic markup, JSON-LD structured data
- **CSS3** — custom properties (design tokens), glassmorphism, CSS animations, responsive
- **JavaScript** — vanilla ES6+, no dependencies

## Commands
| Command | Description |
|---------|-------------|
| `pnpm start` | Serve locally on port 3001 via http-server |

## Structure
```
.
├── index.html              # Main HTML
├── styles.css              # All styles (design system in :root)
├── script.js               # All JS (App module pattern)
├── assets/
│   ├── persona.jpg         # Educator photo
│   ├── welcome-video.mp4   # Hero video
│   └── jobs/               # 10 portfolio images (job1.png - job10.png)
├── favicon-*.png           # Favicons
├── site.webmanifest        # PWA manifest
└── plan.md                 # Modernization changelog
```

## Design System (CSS Custom Properties)
- `--purple-950` through `--purple-100` — purple scale
- `--pink-500`, `--pink-400` — accent pink
- `--gradient-*` — SVG/CSS gradients
- `--glass-*` — glassmorphism tokens
- `--font-display` (Sora) and `--font-body` (Inter)

## Key Patterns
- **Reveal animations**: `[data-reveal="up|left|right"]` with staggered `data-delay` (ms)
- **App module**: `App.init()` bootstraps all features
- **No external dependencies**: no jQuery, no GSAP, no Bootstrap
- **Responsive breakpoints**: 1024px (tablet), 640px (mobile)

## Sections (by anchor ID)
- `#programa` — curriculum cards
- `#portfolio` — image slider
- `#vantagens` — benefit cards
- `#investimento` — pricing cards
- `#contacto` — registration form

## Form Submission
- Submits to Formspree, then redirects to WhatsApp group
- Attribute: `data-formspree="https://formspree.io/f/xnngaorz"`
- WhatsApp group: `https://chat.whatsapp.com/BDokgPqm1GdLGYBL4SFbPC?mode=ems_wa_t`
