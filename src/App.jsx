import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Compass,
  Flame,
  Ghost,
  Globe,
  Heart,
  Orbit,
  Sparkles,
  Clapperboard,
  Drama,
  Zap,
  Play,
  Info,
  Smile,
  Bookmark,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ShowRow from './components/ShowRow.jsx'
import VideoModal from './components/VideoModal.jsx'
import ShowModal from './components/ShowModal.jsx'
import MoodMatch from './components/MoodMatch.jsx'
import Recommendations from './components/Recommendations.jsx'
import ToastContainer from './components/ToastContainer.jsx'
import KidsHome from './components/KidsHome.jsx'
import ParentExitModal from './components/ParentExitModal.jsx'
import Footer from './components/Footer.jsx'
import { shows, genres, sampleProgress } from './data/shows.js'
import { kidsShows } from './data/kidsShows.js'
import { usePersistentState } from './hooks/usePersistentState.js'
import { getShowGenres, matchesGenre, sortShows, SORT_OPTIONS } from './utils/catalog.js'

const GENRE_ICONS = {
  Orbit,
  Zap,
  Drama,
  Heart,
  Compass,
  Globe,
  Flame,
  Ghost,
  Sparkles,
  Clapperboard,
  Smile,
}

const sanitizeWatchlist = (value) =>
  Array.isArray(value) ? [...new Set(value.filter((id) => typeof id === 'string'))] : []

const sanitizeProgress = (value) =>
  value && typeof value === 'object' && !Array.isArray(value)
    ? Object.fromEntries(
        Object.entries(value).filter(
          ([, pct]) => typeof pct === 'number' && pct >= 0 && pct <= 100,
        ),
      )
    : { ...sampleProgress }

function App() {
  const [activeSection, setActiveSection] = useState('Home')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [selectedShow, setSelectedShow] = useState(null)
  const [trailerShow, setTrailerShow] = useState(null)
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [sortBy, setSortBy] = useState('default')
  const [toasts, setToasts] = useState([])
  const toastIdRef = useRef(0)
  const [isKidsMode, setIsKidsMode] = useState(false)
  const [parentExitOpen, setParentExitOpen] = useState(false)
  const [exitTarget, setExitTarget] = useState('Home')

  // Restore and persist the watchlist and viewing progress in localStorage.
  const [watchlist, setWatchlist] = usePersistentState(
    'streamvibe-watchlist',
    [],
    sanitizeWatchlist,
  )
  const [viewingProgress, setViewingProgress] = usePersistentState(
    'streamvibe-progress',
    () => ({ ...sampleProgress }),
    sanitizeProgress,
  )
  // Kids Favourites are stored separately from the main watchlist.
  const [kidsWatchlist, setKidsWatchlist] = usePersistentState(
    'streamvibe-kids-watchlist',
    [],
    sanitizeWatchlist,
  )

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const pushToast = useCallback((title, message, type) => {
    const id = ++toastIdRef.current
    setToasts((prev) => [...prev.slice(-2), { id, title, message, type, duration: 3200 }])
  }, [])

  // Brief loading skeleton for a polished first impression.
  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 900)
    return () => window.clearTimeout(timer)
  }, [])

  // Featured picks for the hero indicator (01 / 04). "The Last Horizon" is first.
  const featuredItems = useMemo(() => {
    const picks = shows.filter((show) => show.featured || ['sv-002', 'sv-005', 'sv-010'].includes(show.id))
    const unique = picks.filter((show, index, arr) => arr.findIndex((s) => s.id === show.id) === index)
    return unique.slice(0, 4)
  }, [])

  const featured = featuredItems[featuredIndex] || featuredItems[0]

  // Category lists generated with filter() from the shared show data.
  const trendingShows = useMemo(() => shows.filter((show) => show.trending), [])
  const continueWatchingShows = useMemo(
    () =>
      shows
        .map((show) => ({
          ...show,
          progress: viewingProgress[show.id] ?? show.progress ?? 0,
        }))
        .filter((show) => show.progress > 0 && show.progress < 100)
        .sort((a, b) => b.progress - a.progress),
    [viewingProgress],
  )
  const originalShows = useMemo(() => shows.filter((show) => show.isOriginal), [])
  const hiddenGemShows = useMemo(() => shows.filter((show) => show.hiddenGem), [])
  const watchlistShows = useMemo(
    () => shows.filter((show) => watchlist.includes(show.id)),
    [watchlist],
  )

  // Genres inferred from the user's saved shows drive personalised picks.
  const likedGenres = useMemo(() => {
    const tags = new Set()
    watchlistShows.forEach((show) => getShowGenres(show).forEach((tag) => tags.add(tag)))
    return [...tags]
  }, [watchlistShows])

  const recommendedShows = useMemo(() => {
    if (likedGenres.length === 0) return []
    const savedIds = new Set(watchlist)
    const candidates = shows.filter((show) => !savedIds.has(show.id))

    const ranked = candidates
      .map((show) => ({
        show,
        overlap: getShowGenres(show).filter((tag) => likedGenres.includes(tag)).length,
      }))
      .sort(
        (a, b) =>
          b.overlap - a.overlap ||
          Number(b.show.rating) - Number(a.show.rating) ||
          a.show.title.localeCompare(b.show.title),
      )

    const genreMatches = ranked.filter(({ overlap }) => overlap > 0).map(({ show }) => show)
    const filler = ranked
      .filter(({ overlap }) => overlap === 0)
      .map(({ show }) => show)

    // Keep genre matches first; top up a thin row with top-rated unsaved picks.
    return [...genreMatches, ...filler].slice(0, Math.max(4, Math.min(8, genreMatches.length)))
  }, [likedGenres, watchlist])

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const searchResults = useMemo(() => {
    if (!normalizedQuery) return []
    return shows.filter((show) => {
      const haystack = `${show.title} ${show.genre} ${show.description}`.toLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [normalizedQuery])

  const genreFilteredShows = useMemo(
    () => shows.filter((show) => matchesGenre(show, selectedGenre)),
    [selectedGenre],
  )

  // Sorting composes with genre filtering without mutating the base lists.
  const sortedGenreShows = useMemo(
    () => sortShows(genreFilteredShows, sortBy),
    [genreFilteredShows, sortBy],
  )

  const visibleByNav = useMemo(() => {
    if (activeSection === 'Series') {
      return shows.filter((show) => show.isOriginal || String(show.episodes).toLowerCase().includes('episode'))
    }
    if (activeSection === 'Movies') {
      return shows.filter((show) => String(show.episodes).toLowerCase().includes('feature'))
    }
    return []
  }, [activeSection])

  const handleNavigate = (section) => {
    if (section === 'Kids') {
      setIsKidsMode(true)
      setSelectedShow(null)
      setTrailerShow(null)
      setParentExitOpen(false)
      setActiveSection('Kids')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    // Leaving Kids Mode always requires the grown-up check.
    if (isKidsMode) {
      setExitTarget(section)
      setParentExitOpen(true)
      return
    }

    setActiveSection(section)

    if (section === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleRequestExitKids = () => {
    setExitTarget('Home')
    setParentExitOpen(true)
  }

  const handleCancelParentExit = () => setParentExitOpen(false)

  const handleConfirmParentExit = () => {
    setParentExitOpen(false)
    setIsKidsMode(false)
    setActiveSection(exitTarget)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const handleToggleKidsFavourite = (showId) => {
    const show = kidsShows.find((item) => item.id === showId)
    const isAdding = !kidsWatchlist.includes(showId)

    setKidsWatchlist((prev) =>
      prev.includes(showId) ? prev.filter((id) => id !== showId) : [...prev, showId],
    )

    if (show) {
      pushToast(
        isAdding ? 'Added to Kids Favourites' : 'Removed from Kids Favourites',
        show.title,
        isAdding ? 'added' : 'removed',
      )
    }
  }

  // Scroll to the active section after it renders (handles conditional sections like Series/Movies).
  useEffect(() => {
    const targetMap = {
      Home: 'home',
      Discover: 'genre-nav',
      Series: 'series-section',
      Movies: 'movies-section',
      'My List': 'my-list',
    }
    const targetId = targetMap[activeSection]
    if (!targetId || activeSection === 'Home') return

    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 60)

    return () => window.clearTimeout(timer)
  }, [activeSection])

  const handleToggleWatchlist = (showId) => {
    const show = shows.find((item) => item.id === showId)
    const isAdding = !watchlist.includes(showId)

    setWatchlist((prev) =>
      prev.includes(showId) ? prev.filter((id) => id !== showId) : [...prev, showId],
    )

    if (show) {
      pushToast(
        isAdding ? 'Added to Watchlist' : 'Removed from Watchlist',
        show.title,
        isAdding ? 'added' : 'removed',
      )
    }
  }

  // Fictional playback tracking: advancing progress on resume, persisted to localStorage.
  const handleResumeWatching = (show) => {
    const current = viewingProgress[show.id] ?? show.progress ?? 0
    const next = Math.min(95, Math.max(5, current + 7))
    setViewingProgress((prev) => ({ ...prev, [show.id]: next }))
    setTrailerShow(show)
  }

  const handleOpenDetails = (show) => {
    setSelectedShow(show)
  }

  const handleCloseDetails = useCallback(() => {
    setSelectedShow(null)
  }, [])

  const handleDiscoverShows = () => {
    setSelectedGenre('All')
    setSortBy('default')
    setActiveSection('Discover')
    window.setTimeout(() => {
      document.getElementById('genre-nav')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  const handlePlay = (show) => {
    // If called from a button click event, fall back to the featured show.
    const target = show && show.trailer ? show : featured
    setTrailerShow(target)
  }

  const handlePlayFromDetails = () => {
    if (selectedShow) {
      setTrailerShow(selectedShow)
      setSelectedShow(null)
    }
  }

  const handleMoreInfoFeatured = () => {
    setSelectedShow(featured)
  }

  const handleSelectFeatured = (index) => {
    setFeaturedIndex(index)
  }

  return (
    <div className="app">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        watchlistCount={watchlist.length}
        isKidsMode={isKidsMode}
        kidsWatchlistCount={kidsWatchlist.length}
        onRequestExitKids={handleRequestExitKids}
      />

      <main id="main-content">
        {isKidsMode ? (
          <KidsHome
            kidsWatchlist={kidsWatchlist}
            onToggleFavourite={handleToggleKidsFavourite}
          />
        ) : (
          <>
        <Hero
          featured={featured}
          onPlay={handlePlay}
          onMoreInfo={handleMoreInfoFeatured}
          featuredIndex={featuredIndex}
          featuredTotal={featuredItems.length}
          featuredItems={featuredItems}
          onSelectFeatured={handleSelectFeatured}
        />

        <div className="content-wrap">
          {isLoading ? (
            <div className="skeleton-block" aria-label="Loading content" aria-busy="true">
              <div className="skeleton-row">
                <div className="skeleton skeleton--title" />
                <div className="skeleton skeleton--cards">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <div className="skeleton skeleton--card" key={index} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Week 2: Genre navigation with immediate filtered results */}
              <section className="genre-nav" id="genre-nav" aria-labelledby="genre-nav-heading">
                <div className="section-header section-header--row">
                  <div>
                    <p className="section-eyebrow">Browse by Mood</p>
                    <h2 className="section-title" id="genre-nav-heading">
                      Genre Navigation
                    </h2>
                    <p className="section-subtitle">
                      Filter the catalogue instantly — pick a vibe and press play.
                    </p>
                  </div>
                  <div className="genre-filters" role="group" aria-label="Genre filters">
                    <button
                      type="button"
                      className={`genre-filter ${selectedGenre === 'All' ? 'is-active' : ''}`}
                      onClick={() => setSelectedGenre('All')}
                      aria-pressed={selectedGenre === 'All'}
                    >
                      All
                    </button>
                    {genres.map((genre) => (
                      <button
                        key={genre.name}
                        type="button"
                        className={`genre-filter ${selectedGenre === genre.name ? 'is-active' : ''}`}
                        onClick={() => setSelectedGenre(genre.name)}
                        aria-pressed={selectedGenre === genre.name}
                      >
                        {genre.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sort-controls" role="group" aria-label="Sort shows">
                  <span className="sort-controls__label">
                    <SlidersHorizontal size={15} aria-hidden="true" />
                    <span>Sort by</span>
                  </span>
                  {SORT_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={`sort-chip ${sortBy === option.id ? 'is-active' : ''}`}
                      onClick={() => setSortBy(sortBy === option.id ? 'default' : option.id)}
                      aria-pressed={sortBy === option.id}
                    >
                      {option.label}
                    </button>
                  ))}
                  {sortBy !== 'default' && (
                    <button
                      type="button"
                      className="sort-chip sort-chip--clear"
                      onClick={() => setSortBy('default')}
                      aria-label="Clear sorting"
                    >
                      <X size={14} aria-hidden="true" />
                      <span>Clear Sorting</span>
                    </button>
                  )}
                </div>

                <ShowRow
                  title={selectedGenre === 'All' ? 'All Shows' : `${selectedGenre} Shows`}
                  eyebrow={selectedGenre === 'All' ? 'Complete Catalogue' : 'Filtered by Genre'}
                  shows={sortedGenreShows}
                  onToggleWatchlist={handleToggleWatchlist}
                  watchlist={watchlist}
                  onOpenDetails={handleOpenDetails}
                  onPlayTrailer={handlePlay}
                  rowId="row-genre-nav"
                />
              </section>

              {/* Week 2: Dedicated My Watchlist section near the top */}
              <section className="my-list-section" id="my-list" aria-labelledby="my-list-heading">
                <div className="section-header">
                  <div>
                    <p className="section-eyebrow">Your Collection</p>
                    <h2 className="section-title" id="my-list-heading">
                      My Watchlist
                    </h2>
                    <p className="section-subtitle">
                      {watchlistShows.length > 0
                        ? `You’ve saved ${watchlistShows.length} ${watchlistShows.length === 1 ? 'title' : 'titles'} to watch later.`
                        : 'Your personal collection of stories to watch next.'}
                    </p>
                  </div>
                </div>

                {watchlistShows.length > 0 ? (
                  <ShowRow
                    title="Saved for Later"
                    eyebrow="My Watchlist"
                    shows={watchlistShows}
                    onToggleWatchlist={handleToggleWatchlist}
                    watchlist={watchlist}
                    onOpenDetails={handleOpenDetails}
                    onPlayTrailer={handlePlay}
                    rowId="row-mylist"
                  />
                ) : (
                  <div className="empty-state empty-state--mylist">
                    <div className="empty-state__icon" aria-hidden="true">
                      <Bookmark size={24} />
                    </div>
                    <p className="empty-state__title">Your Watchlist Is Waiting</p>
                    <p className="empty-state__text">
                      Save the stories you love and find them here whenever you're ready to watch.
                    </p>
                    <button
                      type="button"
                      className="btn btn--primary empty-state__cta"
                      onClick={handleDiscoverShows}
                    >
                      <Compass size={17} aria-hidden="true" />
                      <span>Discover Shows</span>
                    </button>
                  </div>
                )}
              </section>

              <Recommendations
                shows={recommendedShows}
                likedGenres={likedGenres}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
                onOpenDetails={handleOpenDetails}
                onPlayTrailer={handlePlay}
                onDiscoverShows={handleDiscoverShows}
              />

              <MoodMatch
                shows={shows}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
                onOpenDetails={handleOpenDetails}
                onPlayTrailer={handlePlay}
              />

              {normalizedQuery && (
                <section className="search-results" id="search-results" aria-label="Search results">
                  <div className="section-header section-header--search">
                    <div>
                      <p className="section-eyebrow">Search</p>
                      <h2 className="section-title">
                        Results for <span className="text-accent">“{searchQuery.trim()}”</span>
                      </h2>
                      <p className="section-subtitle">
                        {searchResults.length} {searchResults.length === 1 ? 'title' : 'titles'} found
                        by title or genre.
                      </p>
                    </div>
                    {searchQuery && (
                      <button
                        type="button"
                        className="btn btn--ghost"
                        onClick={() => setSearchQuery('')}
                      >
                        Clear search
                      </button>
                    )}
                  </div>

                  {searchResults.length > 0 ? (
                    <ShowRow
                      title="Matching Titles"
                      eyebrow="Search Results"
                      shows={searchResults}
                      onToggleWatchlist={handleToggleWatchlist}
                      watchlist={watchlist}
                      onOpenDetails={handleOpenDetails}
                      onPlayTrailer={handlePlay}
                      rowId="row-search"
                    />
                  ) : (
                    <div className="empty-state">
                      <p className="empty-state__title">No matches found</p>
                      <p className="empty-state__text">
                        Try a different title or genre, like “Sci-Fi”, “Drama”, or “Horizon”.
                      </p>
                    </div>
                  )}
                </section>
              )}

              {(activeSection === 'Series' || activeSection === 'Movies') && !normalizedQuery && (
                <section
                  className="nav-filter-section"
                  id={activeSection === 'Series' ? 'series-section' : 'movies-section'}
                  aria-label={activeSection}
                >
                  <div className="section-header">
                    <div>
                      <p className="section-eyebrow">Browse</p>
                      <h2 className="section-title">{activeSection}</h2>
                      <p className="section-subtitle">
                        {activeSection === 'Series'
                          ? 'Original series and episodic stories made to binge.'
                          : 'Feature-length films for every kind of mood.'}
                      </p>
                    </div>
                  </div>
                  <ShowRow
                    title={activeSection === 'Series' ? 'Series & Episodic Stories' : 'Movies & Features'}
                    eyebrow={activeSection}
                    shows={visibleByNav}
                    onToggleWatchlist={handleToggleWatchlist}
                    watchlist={watchlist}
                    onOpenDetails={handleOpenDetails}
                    onPlayTrailer={handlePlay}
                    rowId={`row-${activeSection.toLowerCase()}`}
                  />
                </section>
              )}

              <div id="discover-anchor" className="anchor-spacer" aria-hidden="true" />

              <ShowRow
                title="Trending Now"
                eyebrow="The Pulse"
                shows={trendingShows}
                onToggleWatchlist={handleToggleWatchlist}
                watchlist={watchlist}
                onOpenDetails={handleOpenDetails}
                onPlayTrailer={handlePlay}
                rowId="row-trending"
              />

              <ShowRow
                title="Continue Watching"
                eyebrow="Pick Up Where You Left Off"
                shows={continueWatchingShows}
                onToggleWatchlist={handleToggleWatchlist}
                watchlist={watchlist}
                onOpenDetails={handleOpenDetails}
                onPlayTrailer={handlePlay}
                onResume={handleResumeWatching}
                showProgress={true}
                rowId="row-continue"
              />

              <ShowRow
                title="Original Series"
                eyebrow="Only on StreamVibe"
                shows={originalShows}
                onToggleWatchlist={handleToggleWatchlist}
                watchlist={watchlist}
                onOpenDetails={handleOpenDetails}
                onPlayTrailer={handlePlay}
                rowId="row-originals"
              />

              <section className="feature-banner" aria-label="Featured editorial spotlight">
                <div className="feature-banner__inner">
                  <img
                    src={featured.backdrop || featured.poster}
                    alt=""
                    className="feature-banner__art"
                    onError={(event) => {
                      event.currentTarget.src = featured.poster
                    }}
                  />
                  <div className="feature-banner__gradient" />
                  <div className="feature-banner__content">
                    <p className="section-eyebrow">StreamVibe Spotlight</p>
                    <p className="feature-banner__quote">
                      “Some horizons aren’t meant to be reached. They’re meant to change you.”
                    </p>
                    <p className="feature-banner__source">— The Last Horizon, Season One</p>
                    <div className="feature-banner__actions">
                      <button
                        type="button"
                        className="btn btn--primary"
                        onClick={() => handlePlay(shows[0])}
                      >
                        <Play size={18} fill="currentColor" aria-hidden="true" />
                        <span>Play the Trailer</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn--secondary"
                        onClick={() => handleOpenDetails(shows[0])}
                      >
                        <Info size={18} aria-hidden="true" />
                        <span>Explore the Series</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              <section className="genre-section" id="genre-section" aria-labelledby="genre-heading">
                <div className="section-header">
                  <div>
                    <p className="section-eyebrow">Explore by Genre</p>
                    <h2 className="section-title" id="genre-heading">
                      Find your next vibe
                    </h2>
                    <p className="section-subtitle">
                      Pick a mood tile to filter the catalogue at the top of the page.
                    </p>
                  </div>
                </div>

                <div className="genre-tiles">
                  {genres.map((genre) => {
                    const Icon = GENRE_ICONS[genre.icon] || Sparkles
                    const isActive = selectedGenre === genre.name
                    return (
                      <button
                        key={genre.name}
                        type="button"
                        className={`genre-tile genre-tile--${genre.tone} ${isActive ? 'is-active' : ''}`}
                        onClick={() => {
                          setSelectedGenre(genre.name)
                          document.getElementById('genre-nav')?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          })
                        }}
                        aria-pressed={isActive}
                        aria-label={`Filter by ${genre.name}`}
                      >
                        <span className="genre-tile__glow" aria-hidden="true" />
                        <span className="genre-tile__icon">
                          <Icon size={24} />
                        </span>
                        <span className="genre-tile__name">{genre.name}</span>
                        <span className="genre-tile__meta">{genre.count} titles</span>
                        <span className="genre-tile__arrow" aria-hidden="true">↗</span>
                      </button>
                    )
                  })}
                </div>
              </section>

              <ShowRow
                title="Hidden Gems"
                eyebrow="Worth the Find"
                shows={hiddenGemShows}
                onToggleWatchlist={handleToggleWatchlist}
                watchlist={watchlist}
                onOpenDetails={handleOpenDetails}
                onPlayTrailer={handlePlay}
                rowId="row-hidden"
              />

              <section className="cta-banner" aria-label="StreamVibe promise">
                <div className="cta-banner__inner">
                  <div>
                    <p className="section-eyebrow">The StreamVibe Promise</p>
                    <h2 className="cta-banner__title">Every frame, made to be felt.</h2>
                    <p className="cta-banner__text">
                      From original series to hidden gems, StreamVibe brings stories that stay
                      with you long after the credits roll.
                    </p>
                  </div>
                  <div className="cta-banner__stats">
                    <div className="cta-stat">
                      <span className="cta-stat__value">4K</span>
                      <span className="cta-stat__label">Cinematic quality</span>
                    </div>
                    <div className="cta-stat">
                      <span className="cta-stat__value">Dolby</span>
                      <span className="cta-stat__label">Immersive sound</span>
                    </div>
                    <div className="cta-stat">
                      <span className="cta-stat__value">∞</span>
                      <span className="cta-stat__label">Stories to discover</span>
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
          </>
        )}
      </main>

      {!isKidsMode && <Footer onNavigate={handleNavigate} />}

      {!isKidsMode && (
        <VideoModal
          isOpen={Boolean(trailerShow)}
          onClose={() => setTrailerShow(null)}
          title={`${trailerShow?.title || featured.title} — Official Trailer`}
          videoSrc={trailerShow?.trailer || '/videos/trailer.mp4'}
          poster={
            trailerShow?.poster ||
            'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80'
          }
        />
      )}

      {!isKidsMode && (
        <ShowModal
          show={selectedShow}
          isInWatchlist={selectedShow ? watchlist.includes(selectedShow.id) : false}
          onToggleWatchlist={handleToggleWatchlist}
          onClose={handleCloseDetails}
          onPlay={handlePlayFromDetails}
        />
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      <ParentExitModal
        isOpen={parentExitOpen}
        onCancel={handleCancelParentExit}
        onConfirm={handleConfirmParentExit}
      />
    </div>
  )
}

export default App
