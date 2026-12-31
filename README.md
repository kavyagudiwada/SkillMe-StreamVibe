# StreamVibe — Beyond the Screen

A polished, cinematic OTT streaming platform homepage built with **React** and **Vite** for **Week 1, Task 1** of the SkillMe React Frontend Development Internship.

StreamVibe is an original streaming concept (not a Netflix clone) with a premium dark visual identity, editorial hero layout, reusable component architecture, and interactive UI features.

## ✨ Features

- **Cinematic hero section** featuring the original series *THE LAST HORIZON* with editorial typography, featured indicator (`01 / 04`), and entrance animations.
- **Native HTML5 video trailers** — a compact `<video controls>` preview band below the hero plus distinct per-show local MP4 trailers (`/videos/sv-001.mp4` … `sv-014.mp4`) in the cinema modal, with a friendly fallback state when a file is unavailable.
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
- **Watchlist (My List)** powered by React state and persisted in `localStorage` (`streamvibe-watchlist`), with add/remove actions on cards and in the details modal.
- **Interactive notification popover** on the navbar bell (Escape and outside-click to close).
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
│       ├── trailer.mp4        # Copy of sv-001.mp4 (default hero trailer)
│       └── sv-001.mp4 … sv-014.mp4   # 14 royalty-free 360p clips
├── screenshots/
│   ├── desktop-hero.png
│   ├── desktop-rows.png
│   ├── trailer-modal.png
│   ├── notifications.png
│   ├── mobile.png
│   └── mobile-rows.png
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

## 🎬 Local Trailer Videos

15 small royalty-free MP4 clips (360p, ~17 MB total) are included in `public/videos/`. Each of the 14 shows has its own trailer (`/videos/sv-001.mp4` … `/videos/sv-014.mp4`), and `trailer.mp4` is the default hero clip. Clips come from [Mixkit](https://mixkit.co/free-stock-video/) under the Mixkit Stock Video Free License (no copyrighted studio footage).

The hero trailer band and cinema modal both use the native HTML5 video element:

```html
<video controls>
  <source src="/videos/trailer.mp4" type="video/mp4" />
</video>
```

If a video file is missing, the modal shows a friendly fallback message with a collapsible developer note instead of faking playback.

## 📸 Screenshots

Captured from the running app in Chrome at 1440×900 (desktop) and 390×844 (mobile):

| Desktop Hero | Show Rows & Genre Tiles |
|---|---|
| ![Desktop Hero](./screenshots/desktop-hero.png) | ![Desktop Rows](./screenshots/desktop-rows.png) |

| Cinema Trailer Modal | Notification Popover |
|---|---|
| ![Trailer Modal](./screenshots/trailer-modal.png) | ![Notifications](./screenshots/notifications.png) |

| Mobile Hero | Mobile Rows |
|---|---|
| ![Mobile Hero](./screenshots/mobile.png) | ![Mobile Rows](./screenshots/mobile-rows.png) |

**LinkedIn post assets:** `screenshots/desktop-hero.png`, `screenshots/desktop-rows.png`, and `screenshots/trailer-modal.png` are ready to attach as the 2–3 screenshots for the submission post.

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



## Internship

This project was built during the remote [React internship](https://www.skill-me-intern.in/internships/react-frontend?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe React internship](https://img.shields.io/static/v1?label=SkillMe&message=React%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=4462)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=4462
