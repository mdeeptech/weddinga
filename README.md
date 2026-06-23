# Abhijeet jeet & Riya — শুভ বিবাহ | Wedding Invitation

A fully animated, immersive Bengali wedding invitation website built with React 18, Tailwind CSS, Framer Motion, Locomotive Scroll, and GSAP.

## Tech Stack

- **React 18** (Vite 5)
- **Tailwind CSS v3** — styling & design tokens
- **Framer Motion v11** — component-level animations
- **Locomotive Scroll v5** — smooth scroll engine
- **GSAP v3 + ScrollTrigger** — timeline & scroll-driven animations

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Production Build

```bash
npm run build
```

The `dist/` folder is ready to deploy to Netlify, Vercel, or GitHub Pages.

## Project Structure

```
src/
├── App.jsx                      # Root — Locomotive init, section layout
├── main.jsx                     # Entry point
├── components/
│   ├── Preloader.jsx            # Full-screen Bengali text reveal
│   ├── Hero.jsx                 # Parallax layers, floating petals
│   ├── MarqueeStrip.jsx         # GSAP infinite horizontal scroll
│   ├── CoupleStory.jsx          # 3D card flip (Abhijeet jeet & Riya )
│   ├── Countdown.jsx            # Flip-digit timer with starfield
│   ├── CeremoniesTimeline.jsx   # Animated timeline of rituals
│   ├── VenueCard.jsx            # 3D tilt card with SVG map
│   ├── MoodBoard.jsx            # Masonry SVG art panels
│   ├── RSVP.jsx                 # Closing invitation + buttons
│   ├── Footer.jsx               # Alpona pattern footer
│   └── AlponaMandala.jsx        # Reusable SVG mandala
├── hooks/
│   └── useLocomotiveScroll.js   # Locomotive + GSAP ScrollTrigger proxy
└── styles/
    └── index.css                # Tailwind directives + custom styles
```

## Customization

- **Wedding Date:** Edit the `WEDDING_DATE` constant in `src/components/Countdown.jsx`
- **Phone Number:** Update the `tel:` link in `src/components/RSVP.jsx`
- **WhatsApp:** Update the `wa.me` link in `src/components/RSVP.jsx`
- **Ceremony Dates:** Edit the `ceremonies` array in `src/components/CeremoniesTimeline.jsx`

---

_With Love — Abhijeet jeet & Riya _
