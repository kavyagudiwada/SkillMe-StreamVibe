# StreamVibe — Beyond the Screen

A polished, cinematic OTT streaming platform homepage built with **React** and **Vite** for **Week 1, Task 1** of the SkillMe React Frontend Development Internship.

StreamVibe is an original streaming concept (not a Netflix clone) with a premium dark visual identity, editorial hero layout, reusable component architecture, and interactive UI features.

## ✨ Features

- **Cinematic hero section** featuring the original series *THE LAST HORIZON* with editorial typography, featured indicator (`01 / 04`), and entrance animations.
- **Native HTML5 video trailer** in a modal (`/videos/trailer.mp4`) with a graceful placeholder state when the local file is missing.
- **Reusable component architecture**:
  - `ShowCard` and `ShowRow` receive data exclusively through props.
  - Show rows are rendered with `.map()` and unique keys.
- **Dynamic content rows** generated with JavaScript `filter()` from shared show data:
  - Trending Now
  - Continue Watching
  - Original Series
  - Explore by Genre
  - Hidden Gems
- **Explore by Genre** creative visual tiles + interactive genre filters.
- **Search** shows by title or genre from the navbar.
- **Watchlist (My List)** powered by React state, with add/remove actions on cards and in the details modal.
- **Movie details modal** with metadata, description, and quick actions.
- **Continue Watching progress indicators**.
- **Responsive design** for desktop, tablet, and mobile (sticky navbar, mobile menu, horizontal scrolling rows).
- **Polished UI details**: smooth hover overlays, glassmorphism accents, ambient gradients, skeleton loading state, accessible labels, and image fallbacks.

## 🛠 Technologies Used

- **React** (JavaScript / JSX)
- **Vite**
- **CSS3** (custom styling, no UI framework)
- **React Hooks** (`useState`, `useEffect`, `useMemo`, `useRef`)
- **Lucide React** (icons)
- **Google Fonts** (Bebas Neue, DM Sans)
- **Native HTML5 Video**

## 📁 Folder Structure

```text
task1/
├── public/
│   ├── favicon.svg
│   └── videos/
│       ├── README.txt
│       └── trailer.mp4        # Add your local trailer video here (not included)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── ShowCard.jsx
│   │   ├── ShowRow.jsx
│   │   ├── VideoModal.jsx
│   │   ├── MovieDetailsModal.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── shows.js
│   ├── assets/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### Installation

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## 🎬 Local Trailer Video

The hero "Watch Now" button opens a trailer modal that uses the native HTML5 video element:

```html
<video controls>
  <source src="/videos/trailer.mp4" type="video/mp4" />
</video>
```

To enable playback:

1. Add a video file named `trailer.mp4`
2. Place it in `public/videos/trailer.mp4`

If the file is missing, the app shows a clear placeholder instruction (it does not fake playback).

## 📸 Screenshots

> Add screenshots/GIFs of the final UI here.

| Desktop | Mobile |
|---|---|
| ![Desktop Screenshot](./screenshots/desktop.png) | ![Mobile Screenshot](./screenshots/mobile.png) |

Suggested screenshots:
- Hero section (The Last Horizon)
- Show rows + hover card overlay
- Genre tiles / filters
- Trailer modal / video placeholder
- Mobile navigation

## ✅ Internship Assignment

**Program:** SkillMe React Frontend Development Internship  
**Task:** Week 1, Task 1 — Build an OTT Streaming Platform Homepage  
**Project:** StreamVibe — Beyond the Screen

### Key Requirements Covered

- React + Vite + JavaScript (JSX)
- Functional components and hooks
- Reusable `ShowCard` and `ShowRow` components (props-driven, no hardcoded show data inside them)
- Show data in `src/data/shows.js` (12+ items with required fields)
- `.map()` rendering with unique keys
- Category filtering using `.filter()`
- Native HTML5 video player (local file)
- Responsive, accessible, polished UI

## 📝 Notes

- Show artwork uses Unsplash images for cinematic visuals and includes image fallback handling.
- The app is frontend-only and uses local mock data (no backend).
