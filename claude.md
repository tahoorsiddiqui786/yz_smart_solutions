# YZ Smart Solutions — Project Notes for Claude

## Project Overview
Single-page website for **YZ Smart Solutions**, a professional IT services company offering:
- United Surveillance (CCTV monitoring, 12/6)
- Data Entry Services
- IT Solutions
- Website Development

**Tech stack:** Pure HTML, CSS, vanilla JavaScript — single `index.html` file, no build tools or dependencies.

---

## File Structure
```
yz_smart_solutions/
├── index.html   # Entire site: HTML + embedded CSS + embedded JS
└── claude.md    # This file
```

---

## Key Features & How They Work

### Dark Mode
- Toggled by `.theme-btn` buttons (desktop `#themeBtn`, mobile `#themeBtnMobile`).
- Adds/removes `body.dark` class.
- Theme persisted in `localStorage` under key `"theme"`.
- All dark overrides are scoped under `body.dark` in CSS.
- Icons: 🌙 (light mode) → ☀️ (dark mode).

### WhatsApp Sticky Button
- Fixed bottom-right `<a class="whatsapp-button">` linking to `https://wa.me/14016608660`.
- Uses an inline WhatsApp SVG (official logo path).
- Bounces via `@keyframes bounce`; animation pauses on hover, showing a scale-up instead.

### Navigation
- Sticky header with backdrop blur.
- Desktop nav uses `ul.nav-links`; mobile uses `#mobileMenu` toggled by `.mobile-menu-btn`.
- Smooth scroll handled by `document.querySelectorAll('a[href^="#"]')` listener.

### Sections (in order)
1. `#home` — Hero with stats (5+ yrs, 12/6 support, 50+ clients, 50+ projects)
2. `#services` — 4 service cards
3. Process Timeline — 5-step animated timeline with scroll-driven progress bar (`#timelineProgress`)
4. `#tools` — 3 custom tool cards with external links
5. `#interactive-showcase` — Tabbed showcase (`switchShowcase(index)`) with 3 service previews
6. `#about` — Why Choose Us + company blurb
7. `#contact` — Contact info cards + form (`handleSubmit`)
8. Footer

### Contact Form
- `handleSubmit(event)` prevents default and shows an alert. **No backend integration — replace with a real form submission service (e.g. Formspree) when needed.**

---

## Contact Details
- Email: `info@yzsolutions.com`
- Phone / WhatsApp: `+1 (401) 660-8660`

---

## Known Patterns & Conventions
- Colors: primary blue `#2563eb`, cyan `#06b6d4`, dark bg `#0f0f0f` / `#111827`.
- All animations use `@keyframes` defined inside the `<style>` block.
- 3D card effects use `transform-style: preserve-3d` + `perspective`.
- Mobile breakpoint: `768px` via `@media (max-width: 768px)`.

---

## Animations — Complete Reference

All animations are defined as `@keyframes` inside the `<style>` block. No external animation library is used.

---

### `@keyframes fadeInUp`
**Used on:** Hero `<h1>`, hero `<p>`, `.btn-primary`, `.btn-secondary`, `.trust-badge`, `.hero-subtitle`, `.tab-content`, `.showcase-content`, `.timeline-step`
```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}
```
- Elements slide up from 30 px below and fade in.
- Triggered by `animation: fadeInUp 0.8s` with staggered `animation-delay` (0.1 s – 1 s) to create a cascade effect on page load.
- Timeline steps use `opacity: 0` + `animation: fadeInUp 1s forwards` with nth-child delays (0.2 s steps) to animate in as the section comes into view.

---

### `@keyframes glow`
**Used on:** `.hero h1`
```css
@keyframes glow {
  from { text-shadow: 0 0 30px rgba(0,0,0,0.8), 0 0 60px rgba(37,99,235,0.5), 0 0 20px rgba(255,255,255,0.3); }
  to   { text-shadow: 0 0 40px rgba(0,0,0,0.9), 0 0 80px rgba(37,99,235,0.7), 0 0 40px rgba(6,182,212,0.5); }
}
```
- Pulses the blue/cyan glow around the hero heading.
- Runs on `alternate` direction so it smoothly cycles back and forth — no hard cut.
- Duration: 2 s, `ease-in-out infinite alternate`.

---

### `@keyframes gradientShift`
**Used on:** `.btn-primary`, `.submit-btn`, `.showcase-card-overlay`
```css
@keyframes gradientShift {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```
- Shifts the horizontal position of a `background-size: 200% 200%` gradient, creating a living colour-flow effect on buttons.
- Duration: 3 s, `ease infinite`.

---

### `@keyframes pulse3D`
**Used on:** Hero `::before` and `::after` pseudo-elements (the radial gradient orbs)
```css
@keyframes pulse3D {
  0%, 100% { transform: scale(1) translateZ(0); opacity: 0.3; }
  50%       { transform: scale(1.5) translateZ(50px); opacity: 0.6; }
}
```
- The two large decorative orbs in the hero section breathe in and out.
- One runs forward (4 s), the other in `reverse` (5 s) so they pulse out of phase.
- `translateZ(50px)` pushes the orb toward the viewer at peak scale, amplifying the depth illusion.

---

### `@keyframes float`
**Used on:** `.tab-icon-large`, `.timeline-node`, `.stat-badge`, showcase blobs (`.showcase::before/::after`)
```css
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-20px); }
}
```
- Gentle vertical levitation loop, 3–6 s duration depending on element.
- Multiple elements use different `animation-delay` values to offset their phase, making the page feel alive without being chaotic.

---

### `@keyframes floatSlow` / `@keyframes floatCard`
**Used on:** `.showcase-icon`, `.showcase-stat`
```css
@keyframes floatSlow {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-10px); }
}
@keyframes floatCard {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50%       { transform: translateY(-15px) rotate(2deg); }
}
```
- `floatSlow` is a gentler version (−10 px) for icons that should feel weightless but not distracting.
- `floatCard` adds a subtle 2° rotation at the apex, making stat overlay cards feel like they're gently tumbling in the air.

---

### `@keyframes bounce`
**Used on:** `.whatsapp-button`
```css
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-10px); }
}
```
- Draws attention to the WhatsApp CTA with a gentle up-and-down bounce (2 s infinite).
- On `:hover`, `animation-play-state: paused` freezes the bounce so a clean `transform: scale(1.15)` takes over without jitter.

---

### `@keyframes shimmer`
**Used on:** `.tool-card::after` pseudo-element
```css
@keyframes shimmer {
  0%   { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
  100% { transform: translateX(100%)  translateY(100%)  rotate(45deg); }
}
```
- A diagonal white gradient strip sweeps across tool cards continuously (3 s), simulating a gloss/light reflection.

---

### `@keyframes spinFlip`
**Used on:** `.tool-icon` on card hover
```css
@keyframes spinFlip {
  0%   { transform: rotateY(0deg)   scale(1); }
  50%  { transform: rotateY(180deg) scale(1.3); }
  100% { transform: rotateY(360deg) scale(1); }
}
```
- Triggered by `.tool-card:hover .tool-icon`.
- Icon does a full Y-axis barrel roll and pulses to 1.3× size at the halfway point — gives the impression of flipping like a coin.

---

### `@keyframes blob`
**Used on:** `.process-blob-1`, `.process-blob-2`, `.process-blob-3`
```css
@keyframes blob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%       { transform: translate(30px, -50px) scale(1.1); }
  66%       { transform: translate(-20px, 20px) scale(0.9); }
}
```
- Three blurred gradient circles in the Process Timeline section drift organically in a triangular path (7 s each, staggered 2 s delays).
- The irregular translate pattern prevents the motion from looking mechanical.

---

### `@keyframes pulse` (timeline nodes)
**Used on:** `.timeline-node::before` and `::after`
```css
@keyframes pulse {
  0%   { transform: scale(1);   opacity: 0.75; }
  100% { transform: scale(1.5); opacity: 0; }
}
```
- Creates a sonar-ping ripple effect around each coloured node circle on the timeline.
- Two rings run the same keyframe with `animation-delay: 1s` on `::after`, so rings are offset and the pulse looks continuous.

---

### `@keyframes particleFloat`
**Used on:** 10 `.particle` elements inside `.showcase-particles`
```css
@keyframes particleFloat {
  0%   { transform: translateY(0)      scale(1); opacity: 0; }
  20%  { opacity: 1; }
  80%  { opacity: 1; }
  100% { transform: translateY(-100vh) scale(0); opacity: 0; }
}
```
- Small 4 × 4 px white dots rise from their fixed positions and shrink to nothing, simulating floating particles.
- Each particle has a unique `left`/`top` position and `animation-duration` (8–15 s) / `animation-delay` (0–4 s) for random-looking distribution.

---

### `@keyframes float3d` / `float3dDelayed` / `pulse3d`
**Used on:** Interactive Showcase section orbs
```css
@keyframes float3d        { 0%,100%{transform:translateY(0) scale(1);}   50%{transform:translateY(-30px) scale(1.1);} }
@keyframes float3dDelayed { 0%,100%{transform:translateY(0) scale(1);}   50%{transform:translateY(30px)  scale(0.9);} }
@keyframes pulse3d        { 0%,100%{transform:translate(-50%,-50%) scale(1);opacity:0.2;} 50%{transform:translate(-50%,-50%) scale(1.2);opacity:0.3;} }
```
- Orb 1 rises + grows; orb 2 sinks + shrinks. Running opposite directions creates parallax depth.
- The centre orb (`pulse3d`) stays centred using `translate(-50%,-50%)` baked into the keyframes so the absolute-centre positioning isn't lost.

---

## 3D Effects — Complete Reference

The site uses CSS 3D transforms throughout. No WebGL or canvas is involved.

---

### Global 3D Context
```css
body {
  perspective: 1000px;
}
```
- Setting `perspective` on `<body>` means all child 3D transforms share **the same vanishing point**, so cards tilt toward a consistent horizon.

---

### Service Cards — Tilt + Lift
```css
.service-card {
  transform-style: preserve-3d;
}
.service-card:hover {
  transform: translateY(-20px) rotateX(10deg) rotateY(-5deg) scale(1.05);
  box-shadow: 0 30px 60px rgba(37,99,235,0.3), 0 0 40px rgba(6,182,212,0.2);
}
```
- `translateY(-20px)` lifts the card off the page.
- `rotateX(10deg)` tips the top of the card toward the viewer (like opening a book).
- `rotateY(-5deg)` adds a slight left-lean for a natural 3D tilt.
- `scale(1.05)` gives a subtle zoom to reinforce closeness.
- The expanded `box-shadow` simulates a deeper shadow cast by the lifted card.
- The service icon on hover adds: `transform: scale(1.3) rotateY(360deg) translateZ(20px)` — spinning in 3D and popping forward out of the card plane.

---

### Tool Cards — Mouse-aware Perspective Tilt
```css
.tool-card {
  transform-style: preserve-3d;
}
.tool-card:hover {
  transform: perspective(1000px) translateY(-15px) rotateX(8deg) rotateY(-8deg) scale(1.08);
  box-shadow: 0 30px 70px rgba(37,99,235,0.4), 0 0 50px rgba(6,182,212,0.3);
}
```
- Each tool card defines its own `perspective(1000px)` inline on the transform (overrides body perspective for this element).
- The `rotateX` / `rotateY` combo at ±8° gives a pronounced but non-disorienting tilt.

---

### Timeline Cards — Subtle Tilt
```css
.timeline-card:hover {
  transform: translateY(-10px) rotateX(2deg);
}
```
- A very conservative 2° `rotateX` so the long card content doesn't become hard to read while still feeling tactile.

---

### Stat Cards — Pop-up with Roll
```css
.stat-card:hover {
  transform: scale(1.15) translateY(-10px) rotateX(10deg);
}
```
- Combines scale, lift, and forward tilt so the small stat cards feel like they're jumping out of the grid.

---

### Interactive Showcase — Real-time Mouse Tracking
```js
showcaseSection.addEventListener('mousemove', (e) => {
  const x = (e.clientX - rect.left  - rect.width  / 2) / rect.width;
  const y = (e.clientY - rect.top   - rect.height / 2) / rect.height;

  showcaseCards.forEach(card => {
    card.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  });

  spotlights.forEach(spotlight => {
    spotlight.style.left      = `${(x + 1) * 50}%`;
    spotlight.style.top       = `${(y + 1) * 50}%`;
    spotlight.style.transform = 'translate(-50%, -50%)';
  });
});
```
- Mouse position is normalised to `−0.5 → +0.5` range relative to the section centre.
- Multiplied by 5° gives a ±2.5° tilt (subtle, not nauseating).
- The `.showcase-spotlight` radial gradient follows the mouse, creating a torch-light feel on the glass card surface.
- `transform-style: preserve-3d` on `.showcase-card` ensures child elements inherit the tilt.

---

### WhatsApp Button — 3D Hover Scale
```css
.whatsapp-button:hover {
  animation-play-state: paused;
  transform: scale(1.15);
}
```
- Simple scale transform; no tilt needed for a circular badge element.

---

### Perspective Grid Background (Showcase Section)
```css
.showcase-bg-grid {
  background-image:
    linear-gradient(to right,  rgba(255,255,255,0.1) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px);
  background-size: 100px 100px;
  transform: perspective(1000px) rotateX(60deg) scale(2) translateY(-50%);
}
```
- A CSS grid pattern is warped with `rotateX(60deg)` to look like a floor receding into the distance — creates depth without any image asset.

---

### `transform-style: preserve-3d` Summary
Applied to: `.service-card`, `.tool-card`, `.stat-card`, `.timeline-card`, `.showcase-card`, `.hero-stat-card`
- Without this, child transforms are flattened into the parent's 2D plane.
- With it, children (like icons with `translateZ`) float in the same 3D space as the parent tilt.

---

## Things to Watch Out For
- The `bounce` animation on `.whatsapp-button` uses `transform`; hover must set `animation-play-state: paused` to avoid conflicts.
- The `toggleTheme()` function must update **both** `#themeBtn` (desktop) and `#themeBtnMobile` (mobile menu).
- There are two `DOMContentLoaded` listeners in the script — one for theme restoration, one for showcase mouse-move effect. Both are intentional.
- External images are loaded from Unsplash (`images.unsplash.com`). Replace with self-hosted assets for production.
- Never add `overflow: hidden` to a parent of a `preserve-3d` card — it collapses the 3D context and flattens the tilt effect.
- Adding `filter` (blur, drop-shadow, etc.) to a `preserve-3d` element also flattens it — apply filters to a wrapper instead.
