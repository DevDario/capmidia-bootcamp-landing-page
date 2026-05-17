# CapMidia Bootcamp — OpenCode Agent Guide

## About
Static landing page for a video editing bootcamp (Adobe Premiere Pro) in Luanda, Angola. Vanilla HTML/CSS/JS.

## Conventions

### HTML
- Naming: BEM-inspired (`hero__text`, `pricing-card--featured`)
- Reveal system: `data-reveal="up|left|right"` + optional `data-delay="<ms>"`
- Tag badges: `<span class="section__tag">` above section headings

### CSS
- Design tokens in `:root` — edit variables there first
- Utility classes: `.gradient-text`, `.btn--primary`, `.btn--outline`
- Section wrapper: `.section` + `.section--dark` for contrast backgrounds
- Animations: defined as `@keyframes`, reveal handled by `[data-reveal].revealed`

### JS
- App module pattern: `App.init()` → `App.cacheElements()` → feature `init*` methods
- All DOM queries cached in `App.elements`
- Features: header scroll, mobile menu, slider (autoplay), counters, reveal, video, form

## Common Tasks

### Add a new section
```html
<section class="section" id="my-id">
  <div class="container">
    <div class="section__header" data-reveal="up">
      <span class="section__tag">Tag</span>
      <h2>Title</h2>
    </div>
    <!-- content -->
  </div>
</section>
```

### Change colors
Edit the `--purple-*` and `--pink-*` custom properties in `styles.css :root`.

### Adjust animation timing
- Reveal: change delay in `data-delay` attribute (milliseconds)
- Slider autoplay: edit interval (ms) in `initSlider()` method
- Counter speed: edit `step` calculation in `initCounters()`

## Notes
- No build step — edit files directly, refresh browser
- All external assets: Google Fonts, Formspree endpoint, WhatsApp link
- JSON-LD structured data in `<head>` for SEO (Event schema)
