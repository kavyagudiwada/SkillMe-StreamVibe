import { useEffect, useMemo, useState } from 'react'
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
} from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ShowRow from './components/ShowRow.jsx'
import VideoModal from './components/VideoModal.jsx'
import MovieDetailsModal from './components/MovieDetailsModal.jsx'
import Footer from './components/Footer.jsx'
import { shows, genres } from './data/shows.js'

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
}

function App() {
  const [activeSection, setActiveSection] = useState('Home')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [trailerShow, setTrailerShow] = useState(null)
  const [detailsShow, setDetailsShow] = useState(null)
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  // Restore and persist the watchlist in localStorage.
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem('streamvibe-watchlist') || '[]')
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem('streamvibe-watchlist', JSON.stringify(watchlist))
    } catch {
      // Ignore storage errors in private browsing modes.
    }
  }, [watchlist])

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
  const continueWatchingShows = useMemo(() => shows.filter((show) => show.progress > 0), [])
  const originalShows = useMemo(() => shows.filter((show) => show.isOriginal), [])
  const hiddenGemShows = useMemo(() => shows.filter((show) => show.hiddenGem), [])
  const watchlistShows = useMemo(
    () => shows.filter((show) => watchlist.includes(show.id)),
    [watchlist],
  )

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const searchResults = useMemo(() => {
    if (!normalizedQuery) return []
    return shows.filter((show) => {
      const haystack = `${show.title} ${show.genre} ${show.description}`.toLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [normalizedQuery])

  const genreFilteredShows = useMemo(() => {
    if (selectedGenre === 'All') return shows
    return shows.filter((show) => show.genre.toLowerCase().includes(selectedGenre.toLowerCase()))
  }, [selectedGenre])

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
    setActiveSection(section)

    if (section === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Scroll to the active section after it renders (handles conditional sections like Series/Movies).
  useEffect(() => {
    const targetMap = {
      Home: 'home',
      Discover: 'genre-section',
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
    setWatchlist((prev) =>
      prev.includes(showId) ? prev.filter((id) => id !== showId) : [...prev, showId],
    )
  }

  const handleOpenDetails = (show) => {
    setDetailsShow(show)
  }

  const handleCloseDetails = () => {
    setDetailsShow(null)
  }

  const handlePlay = (show) => {
    // If called from a button click event, fall back to the featured show.
    const target = show && show.trailer ? show : featured
    setTrailerShow(target)
  }

  const handlePlayFromDetails = () => {
    if (detailsShow) {
      setTrailerShow(detailsShow)
      setDetailsShow(null)
    }
  }

  const handleMoreInfoFeatured = () => {
    setDetailsShow(featured)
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
      />

      <main id="main-content">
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
                <div className="section-header section-header--row">
                  <div>
                    <p className="section-eyebrow">Explore by Genre</p>
                    <h2 className="section-title" id="genre-heading">
                      Find your next vibe
                    </h2>
                    <p className="section-subtitle">
                      Pick a mood. We’ll tune the screen to match it.
                    </p>
                  </div>
                  <div className="genre-filters" aria-label="Genre filters">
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

                <div className="genre-tiles">
                  {genres.map((genre) => {
                    const Icon = GENRE_ICONS[genre.icon] || Sparkles
                    const isActive = selectedGenre === genre.name
                    return (
                      <button
                        key={genre.name}
                        type="button"
                        className={`genre-tile genre-tile--${genre.tone} ${isActive ? 'is-active' : ''}`}
                        onClick={() => setSelectedGenre(genre.name)}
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

                <ShowRow
                  title={selectedGenre === 'All' ? 'All Genres' : `${selectedGenre} Picks`}
                  eyebrow="Curated for You"
                  shows={genreFilteredShows}
                  onToggleWatchlist={handleToggleWatchlist}
                  watchlist={watchlist}
                  onOpenDetails={handleOpenDetails}
                  onPlayTrailer={handlePlay}
                  rowId="row-genre"
                />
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

              <section className="my-list-section" id="my-list" aria-labelledby="my-list-heading">
                <div className="section-header">
                  <div>
                    <p className="section-eyebrow">Your Collection</p>
                    <h2 className="section-title" id="my-list-heading">My List</h2>
                    <p className="section-subtitle">
                      {watchlistShows.length > 0
                        ? `You’ve saved ${watchlistShows.length} ${watchlistShows.length === 1 ? 'title' : 'titles'} to watch later.`
                        : 'Save shows you love. Your personal watchlist will appear here.'}
                    </p>
                  </div>
                </div>

                {watchlistShows.length > 0 ? (
                  <ShowRow
                    title="Saved for Later"
                    eyebrow="My List"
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
                      <Sparkles size={24} />
                    </div>
                    <p className="empty-state__title">Your list is waiting for its first story</p>
                    <p className="empty-state__text">
                      Tap the <strong>+</strong> on any title to add it to My List.
                    </p>
                  </div>
                )}
              </section>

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
      </main>

      <Footer onNavigate={handleNavigate} />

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

      <MovieDetailsModal
        show={detailsShow}
        isOpen={Boolean(detailsShow)}
        onClose={handleCloseDetails}
        onPlay={handlePlayFromDetails}
        onToggleWatchlist={handleToggleWatchlist}
        isInWatchlist={detailsShow ? watchlist.includes(detailsShow.id) : false}
      />
    </div>
  )
}

export default App
