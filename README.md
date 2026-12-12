# Indian Wedding Invitation Website

A responsive, interactive Indian wedding invitation web application built with React, Vite, Tailwind CSS, and Framer Motion, featuring traditional royal maroon-and-gold aesthetics, smooth animations, event timelines, a photo gallery lightbox, background music controls, and RSVP support.

---

## Overview

This project provides an elegant digital wedding invitation inspired by traditional Indian wedding stationery. Guests are greeted with an animated velvet-and-gold curtain opening before exploring the couple's story, live countdown, family blessings, multi-day ceremony timeline, interactive venue map, photo gallery, and RSVP form. It also includes an optional lightweight Node.js backend (`server/index.js`) for self-hosted RSVP persistence and static serving.

---

## Features

- **Animated Curtain Opening**: Velvet-and-gold double-door entrance with rotating mandala motifs and ambient floating petals/gold dust.
- **Hero & Live Countdown**: Script typography with parallax mandala background and real-time countdown to the wedding ceremony.
- **Family Blessings Section**: Framed showcase for both families' details.
- **Ceremony Timeline**: Dedicated sections with marigold *toran* dividers for Haldi, Mehendi, Sangeet, Wedding, and Reception (with optional per-event illustrations).
- **Venue & Directions**: Architectural illustration, embedded Google Maps preview, and one-click Google Maps directions link.
- **Photo Gallery & Video Support**: Masonry-style responsive photo grid with keyboard/touch-enabled lightbox modal and optional pre-wedding video player.
- **Background Music Controller**: Plays a custom audio file or falls back to a built-in Web Audio API melody with play/pause and mute/unmute controls.
- **RSVP Form**: Supports JSON form endpoints (e.g., Formspree or the built-in Node API), WhatsApp fallback, client-side validation, and guest count selector.
- **Accessibility & Reduced Motion**: Respects `prefers-reduced-motion`, includes `aria-label` attributes, focus-visible outlines, and live status regions.

---

## Technologies Used

- **Frontend**: React 18, Vite 5, Tailwind CSS 3, Framer Motion 11, Lucide React
- **Styling & Typography**: Custom Tailwind palette (`maroon`, `deep`, `ivory`, `gold`, `champagne`, `rose`) with Google Fonts (*Great Vibes*, *Cormorant Garamond*, *EB Garamond*)
- **Backend (Optional Self-Hosted RSVP Server)**: Node.js built-in `http`, `fs/promises`, and `crypto` modules
- **Testing**: Node.js built-in test runner (`node --test`)

---

## Screenshots

> Add screenshots of the running website in a `screenshots/` folder (or update the paths below) once captured.

| Curtain Opening | Hero & Countdown |
| :---: | :---: |
| ![Opening Screen](screenshots/opening.png) *(Placeholder)* | ![Hero & Countdown](screenshots/hero-countdown.png) *(Placeholder)* |

| Ceremony Timeline | Photo Gallery & RSVP |
| :---: | :---: |
| ![Event Timeline](screenshots/events.png) *(Placeholder)* | ![Gallery & RSVP](screenshots/gallery-rsvp.png) *(Placeholder)* |

---

## Project Folder Structure

```text
indian-wedding-invitation/
├── public/                     # Static media assets (photos, SVG placeholders, optional audio/video)
│   ├── p1.jpg ... p4.jpg
│   └── p1.svg ... p4.svg
├── scripts/
│   └── dev.js                  # Helper script to run backend server and Vite dev server together
├── server/
│   └── index.js                # Optional Node.js static + RSVP REST API server (/api/health, /api/rsvp)
├── src/
│   ├── components/
│   │   ├── Countdown.jsx       # Live days/hours/minutes/seconds countdown
│   │   ├── Deco.jsx            # Mandala SVG, dividers, marigold Toran, floating petals/dust
│   │   ├── EventTimeline.jsx   # Haldi, Mehendi, Sangeet, Wedding, Reception cards
│   │   ├── FamilySection.jsx   # Bride & groom family blessings
│   │   ├── FooterSection.jsx   # Closing blessing & animated mandala footer
│   │   ├── HeroSection.jsx     # Couple names, invitation message & countdown band
│   │   ├── InvitationOpening.jsx # Animated entrance screen
│   │   ├── MusicController.jsx # Custom MP3 or Web Audio API melody controller
│   │   ├── PhotoGallery.jsx    # Masonry gallery + accessible lightbox modal
│   │   ├── RSVPSection.jsx     # RSVP form with endpoint & WhatsApp support
│   │   ├── ScrollTools.jsx     # Top scroll progress bar & back-to-top button
│   │   └── VenueSection.jsx    # Venue address, embedded map & directions link
│   ├── index.css               # Tailwind layers & custom animations
│   ├── main.jsx                # Root React application
│   └── weddingConfig.js        # Central configuration for names, dates, events, venue & media
├── tests/
│   └── server.test.js          # Integration tests for the Node.js server & static assets
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── vite.config.js
```

---

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/NandiniTele/indian-wedding-invitation.git
   cd indian-wedding-invitation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

---

## Running Locally

### Frontend Development Server (Vite)

```bash
npm run dev
```

Open the local URL printed in your terminal (typically `http://localhost:5173`).

### Full-Stack Mode (Vite + Local RSVP API Server)

To run both the frontend dev server and the local RSVP backend (`http://localhost:3001`) together:

```bash
node scripts/dev.js
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

Or serve the built `dist/` folder together with the RSVP API using the Node.js server:

```bash
npm run build
node server/index.js
```

### Running Server Tests

```bash
npm run build
node --test tests/server.test.js
```

---

## Customization

1. **Update Couple, Family, Events, Venue & RSVP Settings**
   Edit [`src/weddingConfig.js`](src/weddingConfig.js):
   - `bride`, `groom`, `invite`, `date`, `dateText`
   - `families`: Parents' names and family details
   - `events`: Ceremony names, dates, times, venues, descriptions, and optional `image` paths
   - `venue`: Venue name and full address for Google Maps embed & directions
   - `photos`, `video`, `music`: Filenames placed inside `public/`
   - `rsvp`: Set `endpoint` (e.g., Formspree URL or `http://localhost:3001/api/rsvp`) and/or `whatsapp` (country code + number, e.g., `9198XXXXXXXX`)

2. **Add Your Media Files**
   Place your photos (`p1.jpg`, etc.), optional background music (`music.mp3`), and optional pre-wedding video (`prewedding.mp4`) inside the `public/` directory.

3. **Customize Theme Colors & Fonts**
   Update [`tailwind.config.js`](tailwind.config.js) and [`index.html`](index.html) to adjust color tokens or Google Fonts.

---

## Deployment

Since `vite.config.js` sets `base: './'`, the static build works on any static hosting provider:

1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Deploy the generated `dist/` directory to **Vercel**, **Netlify**, **GitHub Pages**, or **Cloudflare Pages**.
3. If using a static host, configure `rsvp.endpoint` in `src/weddingConfig.js` with a form backend (such as Formspree) or configure `rsvp.whatsapp` for instant WhatsApp RSVPs.
4. For full-stack hosting with the built-in JSON RSVP storage (`server/index.js`), deploy to a Node.js host (e.g., Render, Railway, or a VPS), run `npm run build`, and start `node server/index.js` (respecting `process.env.PORT`).

---

## Author

**Nandini Tele**
GitHub: [https://github.com/NandiniTele](https://github.com/NandiniTele)
