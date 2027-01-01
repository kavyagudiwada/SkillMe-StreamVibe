# StreamVibe — Beyond the Screen

A polished, cinematic OTT streaming platform built with **React** and **Vite** for **Week 1, Task 1** and **Week 2** of the SkillMe React Frontend Development Internship.

StreamVibe is an original streaming concept (not a Netflix clone) with a premium dark visual identity, editorial hero layout, reusable component architecture, and interactive UI features.

## ✨ Features

- **Cinematic hero section** featuring the original series *THE LAST HORIZON* with editorial typography, featured indicator (`01 / 04`), and entrance animations.
- **Native HTML5 video trailers** — a compact `<video controls>` preview band below the hero plus distinct per-show local MP4 trailers (`/videos/sv-001.mp4` … `sv-016.mp4`) in the cinema modal, with a friendly fallback state when a file is unavailable.
- **Reusable component architecture**:
  - `ShowCard` and `ShowRow` receive data exclusively through props.
  - Show rows are rendered with `.map()` and unique keys.
- **Dynamic content rows** generated with JavaScript `filter()` from shared show data:
  - Trending Now
  - Continue Watching
  - Original Series
  - Explore by Genre
  - Hidden Gems
- **Interactive Genre Navigation** — All, Drama, Comedy, Sci-Fi, Action, Thriller, Romance, Adventure buttons powered by `selectedGenre` + `.filter()`, plus creative visual genre tiles.
- **Search** shows by title or genre from the navbar.
- **Watchlist (My Watchlist)** powered by lifted React state and persisted in `localStorage` (`streamvibe-watchlist`), with add/remove actions on every `ShowCard` and in `ShowModal`.
- **Navbar watchlist icon** with a live count badge that always matches `watchlist.length`; clicking it or My List scrolls to the My Watchlist section.
- **Interactive notification popover** on the navbar bell (Escape and outside-click to close).
- **Reusable `ShowModal`** with poster/backdrop, full metadata, description, Add/Remove from Watchlist, Escape/backdrop/Close dismissal, and smooth open/close animations.
- **Continue Watching progress indicators** with persisted fictional viewing progress and a one-click **Resume Watching** action.
- **MoodMatch Discovery** — Adventure, Feel-Good, Mystery, and Chill moods mapped to genres, with a clear selection option.
- **Personalised recommendations (“Because You Like...”)** derived from the genres in your watchlist, excluding saved titles.
- **Sort & Discover** — Highest Rated, Newest, and A–Z sorting that composes with genre filtering, plus a clear sorting option.
- **Animated, accessible toast notifications** for watchlist additions and removals (auto-dismissing).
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
│   ├── kids/                  # Local SVG illustrations for Kids shows
│   │   ├── rocket.svg
│   │   ├── dino.svg
│   │   ├── rainbow.svg
│   │   └── ... (12 colourful posters)
│   └── videos/
│       ├── README.txt
│       ├── trailer.mp4        # Copy of sv-001.mp4 (default hero trailer)
│       └── sv-001.mp4 … sv-016.mp4   # 16 royalty-free 360p clips
├── screenshots/
│   ├── desktop-hero.png
│   ├── desktop-rows.png
│   ├── trailer-modal.png
│   ├── show-modal.png
│   ├── recommendations.png
│   ├── moodmatch.png
│   ├── toasts.png
│   ├── notifications.png
│   ├── kids-hero.png
│   ├── kids-filters.png
│   ├── kids-favourites.png
│   ├── kids-modal.png
│   ├── kids-exit.png
│   ├── kids-mobile.png
│   ├── mobile.png
│   └── mobile-rows.png
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── ShowCard.jsx
│   │   ├── ShowRow.jsx
│   │   ├── VideoModal.jsx
│   │   ├── ShowModal.jsx
│   │   ├── MoodMatch.jsx
│   │   ├── Recommendations.jsx
│   │   ├── ToastContainer.jsx
│   │   ├── KidsHome.jsx
│   │   ├── KidsShowCard.jsx
│   │   ├── KidsShowRow.jsx
│   │   ├── KidsShowModal.jsx
│   │   ├── ParentExitModal.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── shows.js
│   │   └── kidsShows.js
│   ├── hooks/
│   │   └── usePersistentState.js
│   ├── utils/
│   │   └── catalog.js
│   ├── assets/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── kids.css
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

## ☁️ Cloudflare Workers Deployment (GitHub-connected)

This repo is configured for **Cloudflare Workers Builds** (GitHub integration) from the repository root.

- **Root directory:** `/` (repo root, where `package.json` lives)
- **Production branch:** `main`
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Build output:** `dist/` (Vite default)
- **Wrangler config:** `wrangler.jsonc` deploys `./dist` as static assets with `not_found_handling: "single-page-application"` (so unknown paths / SPA refreshes serve `index.html`).

### Automatic deploys
With the Cloudflare Workers GitHub integration connected to this repo and `main` as the production branch, every push to `main` triggers a Cloudflare build + deploy using the commands above (no manual deploy needed).

### Manual/local verification
```bash
npm ci
npm run build
npx wrangler deploy
```

> Note: `npx wrangler deploy` requires Cloudflare authentication (`wrangler login` or `CLOUDFLARE_API_TOKEN`/`CLOUDFLARE_ACCOUNT_ID` in CI). Do not commit secrets.

## 🎬 Local Trailer Videos

17 small royalty-free MP4 clips (360p, ~19 MB total) are included in `public/videos/`. Each of the 16 shows has its own trailer (`/videos/sv-001.mp4` … `/videos/sv-016.mp4`), and `trailer.mp4` is the default hero clip. Clips come from [Mixkit](https://mixkit.co/free-stock-video/) under the Mixkit Stock Video Free License (no copyrighted studio footage).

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

| Cinema Trailer Modal | Show Details Modal |
|---|---|
| ![Trailer Modal](./screenshots/trailer-modal.png) | ![Show Details Modal](./screenshots/show-modal.png) |

| MoodMatch Discovery | Because You Like... & Toasts |
|---|---|
| ![MoodMatch](./screenshots/moodmatch.png) | ![Recommendations & Toasts](./screenshots/recommendations.png) |

| STREAMVIBE Kids Home | Kids Category Filters |
|---|---|
| ![Kids Hero](./screenshots/kids-hero.png) | ![Kids Filters](./screenshots/kids-filters.png) |

| Kids Favourites | Parent Exit Gate |
|---|---|
| ![Kids Favourites](./screenshots/kids-favourites.png) | ![Parent Exit Gate](./screenshots/kids-exit.png) |

| Notification Popover | Mobile My Watchlist |
|---|---|
| ![Notifications](./screenshots/notifications.png) | ![Mobile Watchlist](./screenshots/mobile-rows.png) |

| Mobile Hero | Mobile Rows |
|---|---|
| ![Mobile Hero](./screenshots/mobile.png) | ![Mobile Rows](./screenshots/mobile-rows.png) |

**LinkedIn post assets:** `screenshots/desktop-hero.png`, `screenshots/desktop-rows.png`, `screenshots/show-modal.png`, and `screenshots/trailer-modal.png` are ready to attach as screenshots for your submission post.

## 🧩 Week 2 — Interactive React State & Event Handling

Week 2 extended the Week 1 homepage into a fully interactive experience without replacing its design or components:

- **`useState` & state lifting:** `selectedGenre`, `selectedShow`, and `watchlist` live together in `App.jsx` and flow down to children through props.
- **Genre filtering:** `selectedGenre` (`All`, `Drama`, `Comedy`, `Sci-Fi`, `Action`, `Thriller`, `Romance`, `Adventure`) updates on click; `shows.filter(...)` produces the visible cards with `.map()` and `key={show.id}`.
- **Show details modal (`ShowModal.jsx`):** clicking a `ShowCard` sets `selectedShow` and conditionally renders the modal with backdrop, title, genre, year, rating, duration, description, and extra facts. Closes via the Close button, dark backdrop click, or Escape, with smooth open/close animations.
- **Watchlist:** `toggleWatchlist(showId)` uses immutable updates (`filter` / spread) and stores only show IDs, preventing duplicates. `watchlist.includes(show.id)` controls the Add to Watchlist / Remove from Watchlist labels on cards and in the modal, and persists to `localStorage`.
- **My Watchlist section:** placed near the top below the hero and genre navigation; looks up complete show objects by ID, reuses `ShowRow`, and shows an illustrated empty state with a **Discover Shows** button when empty.
- **Navbar count & props/event handlers:** `watchlist.length` is passed to `Navbar` for the live watchlist icon badge; `onNavigate('My List')` scrolls to the My Watchlist section. Child components never import show data directly — all data and callbacks arrive through props.

## 🚀 Beyond Week 2 — Personalisation & Discovery

Built on top of the Week 1 and Week 2 foundations without replacing any existing component:

- **Watchlist persistence:** `usePersistentState` (`src/hooks/usePersistentState.js`) restores the ID-only watchlist from `streamvibe-watchlist` on load, saves immutable updates immediately, and deduplicates saved IDs.
- **MoodMatch Discovery (`MoodMatch.jsx`):** Adventure, Feel-Good, Mystery, and Chill mood cards mapped to relevant genres (`src/utils/catalog.js`). Matching titles render through the existing `ShowRow` / `ShowCard`, and **Clear Mood** resets the selection.
- **Personalised recommendations (`Recommendations.jsx`):** a **“Because You Like...”** row scores catalogue titles against genres inferred from your watchlist, excludes saved shows, and shows a friendly fallback when no recommendations are available.
- **Continue Watching:** fictional sample percentages (`sampleProgress`) are merged with persisted `streamvibe-progress` values. Progress bars use ARIA `progressbar` semantics, and **Resume Watching** opens the show trailer while advancing and saving progress.
- **Toast notifications (`ToastContainer.jsx`):** animated, auto-dismissing `role="status"` notifications confirm watchlist additions and removals, with manual dismiss buttons and a pointer-events-free wrapper that keeps page scrolling available.
- **Sort & Discover:** `sortShows` supports Highest Rated, Newest, and A–Z sorting. Sorting composes with `selectedGenre` filtering, and **Clear Sorting** restores the curated order.

## 🌈 StreamVibe Kids — Little Vibes, Big Adventures!

A dedicated, playful, and colourful kids streaming experience (`KidsHome.jsx`) accessible from the **Kids** item in the navbar, while keeping the main StreamVibe homepage unchanged:

- **Distinct playful design:** Bright purple, sky blue, soft yellow, coral, and mint green palette (`kids.css`) with rounded cards, Fredoka-friendly typography, playful animations, and a dedicated Kids hero. The main StreamVibe homepage keeps its original cinematic dark identity.
- **Separate Kids homepage:** Clicking **Kids** in the navbar switches to Kids Mode (`isKidsMode` state in `App.jsx`) and renders a completely separate Kids homepage; the main hero/rows/footer are hidden in Kids Mode.
- **Dedicated Kids dataset (`src/data/kidsShows.js`):** 12 original, fictional kids shows with `id`, `title`, `genre`, `ageGroup`, `rating`, `poster`, and `description` (local SVG illustrations in `public/kids/`).
- **Reusable Kids components:** `KidsShowCard.jsx`, `KidsShowRow.jsx`, and `KidsShowModal.jsx` — data flows through props, rows are rendered with `.map()` and unique keys.
- **Dedicated Kids sections:**
  - Popular Kids Shows
  - Animated Adventures
  - Learn & Explore
  - Animal Kingdom
  - Bedtime Stories
  - Kids Favourites
- **Interactive category filters:** “Pick a Vibe” filter pills (All / Animated Adventures / Learn & Explore / Animal Kingdom / Bedtime Stories) update local React state and conditionally render the matching row.
- **Dedicated Kids Watchlist (Kids Favourites):** heart actions save IDs to a separate persisted key (`streamvibe-kids-watchlist`) via `usePersistentState`, with duplicate prevention and a friendly empty state.
- **Kids profile indicator:** the navbar shows a Kids Profile badge with a live favourites count while in Kids Mode.
- **Safety & parental controls:** every show displays an `ageGroup` label on cards and in the details modal; leaving Kids Mode (Exit Kids Mode button or any main nav item) opens `ParentExitModal.jsx` with a simple grown-up math check before returning to the main app.
- **Responsive layout:** fully responsive across desktop, tablet, and mobile viewports.

## ✅ Internship Assignment

**Program:** SkillMe React Frontend Development Internship  
**Week 1, Task 1:** Build an OTT Streaming Platform Homepage  
**Week 2:** Make the platform interactive with `useState`, event handlers, props, conditional rendering, and lifted state  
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
