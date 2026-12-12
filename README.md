# Indian Wedding Invitation Website

A responsive, interactive Indian wedding invitation web application built with React, Vite, Tailwind CSS, and Framer Motion, featuring traditional royal maroon-and-gold aesthetics, festive animations, event timelines, a photo gallery lightbox, background music controls, and RSVP functionality.

---

## Overview

This project provides an elegant digital wedding invitation inspired by traditional Indian wedding stationery. Guests are greeted with an animated velvet-and-gold double-door entrance before exploring the couple's shimmer-accented hero section, live countdown, family blessings, multi-day ceremony timeline with custom festive visual effects, interactive venue map, masonry photo gallery, and RSVP form. It also includes an optional lightweight Node.js backend (`server/index.js`) for local or self-hosted RSVP persistence and static file serving.

---

## Features and Animations

- **Animated Curtain Opening**: Velvet-and-gold double-door entrance (`InvitationOpening.jsx`) with rotating mandala motifs, radial sparkle burst on entry, and ambient floating petals/gold dust.
- **Hero & Luxury Italic Typography**: Romantic `Playfair Display Italic` for the couple's names paired with subtle burgundy-to-gold shimmer (`.shimmer`), `Cormorant Garamond` headings and dates, `Lato` supporting text, parallax rotating mandala background, and real-time days/hours/minutes/seconds countdown.
- **Interactive Tap/Click Petal Burst**: Clicking or tapping anywhere inside the invitation triggers a subtle petal shower (`TapBurst` in `Effects.jsx`), automatically disabled when `prefers-reduced-motion` is enabled.
- **Family Blessings Section**: Gold-framed showcase for both families' details with reveal transitions.
- **Ceremony Timeline with Festive Effects**: Dedicated cards with marigold *toran* dividers for Haldi, Mehendi, Sangeet, Wedding, and Reception, paired with ceremony-specific `EventFx` decorations (falling golden drops, twinkling bulbs with swinging lanterns, swinging temple bells, and firework bursts).
- **Venue & Directions**: Architectural illustration, embedded Google Maps preview, and one-click Google Maps directions link.
- **Photo Gallery & Video Support**: Masonry-style responsive photo grid with keyboard (`ArrowLeft`/`ArrowRight`) and touch-swipe lightbox modal, plus optional pre-wedding video player.
- **Background Music Controller**: Plays a custom audio track from `public/` or falls back to a built-in Web Audio API melody with play/pause and mute/unmute controls.
- **RSVP Form**: Supports JSON POST endpoints (e.g., Formspree or the built-in Node API), WhatsApp message fallback, guest count stepper (0–20), attendance toggle, and client-side validation.
- **Glowing Footer Diyas**: Animated mandala reveal paired with flickering diyas (`Diyas` in `Effects.jsx`).
- **Accessibility & Reduced Motion**: Respects `prefers-reduced-motion`, provides `aria-label` controls, keyboard-accessible modal navigation, focus-visible outlines, and live status regions.

---

## Technologies Used

- **Frontend**: React 18, Vite 5, Tailwind CSS 3, Framer Motion 11, Lucide React
- **Styling & Typography**: Custom Tailwind palette (`maroon`, `deep`, `ivory`, `gold`, `champagne`, `rose`) with Google Fonts (*Playfair Display Italic*, *Cormorant Garamond*, *Lato*)
- **Backend (Optional Self-Hosted RSVP Server)**: Node.js built-in `node:http`, `node:fs/promises`, and `node:crypto` modules
- **Testing**: Node.js built-in test runner (`node --test`)

---

## Screenshots

> Add screenshots of the running website in a `screenshots/` folder (or update the paths below) once captured.

| Curtain Opening | Hero & Countdown |
| :---: | :---: |
| ![Opening Screen](screenshots/opening.png) *(Placeholder)* | ![Hero & Countdown](screenshots/hero-countdown.png) *(Placeholder)* |

| Ceremony Timeline & Effects | Photo Gallery & RSVP |
| :---: | :---: |
| ![Event Timeline](screenshots/events.png) *(Placeholder)* | ![Gallery & RSVP](screenshots/gallery-rsvp.png) *(Placeholder)* |

---

## Project Folder Structure

```text
indian-wedding-invitation/
├── public/                       # Static media assets (photos, SVG placeholders, optional audio/video)
│   ├── p1.jpg ... p4.jpg
│   └── p1.svg ... p4.svg
├── scripts/
│   └── dev.js                    # Helper script to run backend server and Vite dev server together
├── server/
│   └── index.js                  # Optional Node.js static + RSVP REST API server (/api/health, /api/rsvp)
├── src/
│   ├── components/
│   │   ├── Countdown.jsx         # Live days/hours/minutes/seconds countdown
│   │   ├── Deco.jsx              # Mandala SVG, dividers, marigold Toran, floating petals/dust
│   │   ├── Effects.jsx           # Ceremony EventFx animations, footer Diyas, and TapBurst
│   │   ├── EventTimeline.jsx     # Haldi, Mehendi, Sangeet, Wedding, Reception sections
│   │   ├── FamilySection.jsx     # Bride & groom family blessings
│   │   ├── FooterSection.jsx     # Closing blessing, animated mandala, and flickering diyas
│   │   ├── HeroSection.jsx       # Couple names with shimmer effect, invite message & countdown band
│   │   ├── InvitationOpening.jsx # Animated double-door entrance screen
│   │   ├── MusicController.jsx   # Custom MP3 or Web Audio API melody controller
│   │   ├── PhotoGallery.jsx      # Masonry gallery + keyboard/touch lightbox modal
│   │   ├── RSVPSection.jsx       # RSVP form with endpoint & WhatsApp support
│   │   ├── ScrollTools.jsx       # Top scroll progress bar & back-to-top button
│   │   └── VenueSection.jsx      # Venue address, embedded map & directions link
│   ├── index.css                 # Tailwind layers & custom CSS keyframe animations
│   ├── main.jsx                  # Root React application
│   └── weddingConfig.js          # Central configuration for names, dates, events, venue & media
├── tests/
│   └── server.test.js            # Integration tests for the Node.js server & static assets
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

## Local Development

### Frontend Development Server (Vite)

```bash
npm run dev
```

Open the local URL printed in your terminal (for example `http://localhost:5173`).

### Full-Stack Mode (Vite + Local RSVP API Server)

To run both the Vite dev server and the local RSVP backend (`http://localhost:3001`) together:

```bash
node scripts/dev.js
```

### Running Server Tests

Build the frontend first so `server/index.js` can serve `dist/`, then run the Node test suite:

```bash
npm run build
node --test tests/server.test.js
```

---

## Customization Guide

### Wedding Information (`src/weddingConfig.js`)

Edit [`src/weddingConfig.js`](src/weddingConfig.js) to update all wedding details:

- `bride`, `groom`: Couple names displayed on the entrance curtain, hero section, footer, and page `<title>`.
- `invite`: Short invitation message shown in the hero section and meta description.
- `date`, `dateText`: ISO-8601 wedding date/time string used by the countdown timer (e.g., `'2027-02-14T10:30:00+05:30'`) and formatted display text.
- `families`: Array of family blessing entries (`title`, `parents`, `line`).
- `events`: Array of ceremonies (`name`, `art`, `date`, `time`, `venue`, `text`, and optional `image`). Events sharing the same `image` value are grouped together automatically.
- `venue`: `name` and `address` used for the embedded Google Maps preview and directions button.

### Images, Video, and Music

Place your media files inside the [`public/`](public/) folder and reference their filenames in [`src/weddingConfig.js`](src/weddingConfig.js):

- **`photos`**: Array of image filenames (e.g., `['p1.jpg', 'p2.jpg', 'p3.jpg', 'p4.jpg']`). Leaving `photos` empty (and `video` empty) hides the gallery section.
- **`video`**: Optional pre-wedding video filename (e.g., `'prewedding.mp4'`).
- **`music`**: Optional audio filename (e.g., `'music.mp3'`). When left empty (`''`), the site plays a gentle built-in Web Audio API melody after clicking **Enter invitation**.

You can also customize theme colors and font families in [`tailwind.config.js`](tailwind.config.js) and [`index.html`](index.html).

---

## RSVP Functionality and Configuration

[`src/components/RSVPSection.jsx`](src/components/RSVPSection.jsx) validates guest name and phone number (10–15 digits) and supports three modes based on `rsvp` in [`src/weddingConfig.js`](src/weddingConfig.js):

1. **JSON Form Endpoint (`rsvp.endpoint`)**: Sends a `POST` request with `Content-Type: application/json` and `Accept: application/json` (compatible with services like Formspree or a hosted instance of `server/index.js` at `/api/rsvp`).
2. **WhatsApp Fallback (`rsvp.whatsapp`)**: If `endpoint` is empty and a country-coded number (e.g., `'9198XXXXXXXX'`) is set, opens a pre-filled `https://wa.me/...` message in a new tab.
3. **Demo / Unconfigured State**: If both `endpoint` and `whatsapp` are empty, displays a friendly notice asking guests to contact the family directly.

If using the included local/self-hosted server (`server/index.js`), RSVPs are stored in `data/rsvps.json` via `/api/rsvp` (`GET`, `POST`, `DELETE`) and `/api/health`.

---

## Production Build

Create an optimized production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally with Vite:

```bash
npm run preview
```

Or serve the built `dist/` folder alongside the RSVP API using the Node.js server:

```bash
node server/index.js
```

---

## Deployment (Vercel)

This project builds as a static Vite React site (`dist/`), making it ready for Vercel out of the box without a `vercel.json` file (there are no client-side sub-routes):

1. **Import from GitHub**: Log in to [Vercel](https://vercel.com), click **Add New… → Project**, and import `NandiniTele/indian-wedding-invitation`.
2. **Configure Vite Build Settings**:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./`
   - **Install Command**: `npm install`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. **Environment Variables**: None are required.
4. **Deploy**: Click **Deploy** and wait for Vercel to run `npm run build` and publish the `dist/` output.
5. **Redeploy After GitHub Updates**: Any new commit pushed to the `main` branch on GitHub automatically triggers a new Vercel production deployment (you can also manually redeploy from the **Deployments** tab in the Vercel dashboard).
6. **RSVP Limitations & External Configuration**: Vercel's static Vite hosting does not run the local Node.js server (`server/index.js`) or provide persistent filesystem storage for `data/rsvps.json`. The site remains fully usable without a backend, and to collect live RSVPs on Vercel, configure either `rsvp.whatsapp` (zero-backend WhatsApp message flow) or `rsvp.endpoint` (a free/external JSON form endpoint such as Formspree, or a separately hosted backend) in [`src/weddingConfig.js`](src/weddingConfig.js) and push the update.

---

## Author

**Nandini Tele**
GitHub: [https://github.com/NandiniTele](https://github.com/NandiniTele)
