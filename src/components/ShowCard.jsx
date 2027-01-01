import { useState } from 'react'
import { Play, Plus, Check, Star, Info } from 'lucide-react'

const FALLBACK_POSTER =
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80'

function getGenreTone(genre = '') {
  const value = genre.toLowerCase()
  if (value.includes('sci-fi')) return 'violet'
  if (value.includes('thriller') || value.includes('action')) return 'cyan'
  if (value.includes('drama') || value.includes('mystery')) return 'rose'
  if (value.includes('romance')) return 'pink'
  if (value.includes('adventure')) return 'amber'
  return 'teal'
}

/**
 * ShowCard
 * Receives all show information through props (no hardcoded show data).
 */
function ShowCard({
  show,
  onToggleWatchlist,
  isInWatchlist,
  onOpenDetails,
  onPlayTrailer,
  onResume,
  showProgress = false,
}) {
  const [imgSrc, setImgSrc] = useState(show.poster)
  const [imgLoaded, setImgLoaded] = useState(false)
  const genreTone = getGenreTone(show.genre)

  const handleImageError = () => {
    setImgSrc(FALLBACK_POSTER)
    setImgLoaded(true)
  }

  const handleWatchlistClick = (event) => {
    event.stopPropagation()
    onToggleWatchlist(show.id)
  }

  const handlePlayClick = (event) => {
    event.stopPropagation()
    onPlayTrailer(show)
  }

  const handleResumeClick = (event) => {
    event.stopPropagation()
    onResume?.(show)
  }

  const handleDetailsClick = () => {
    onOpenDetails(show)
  }

  const handleKeyDown = (event) => {
    // Only open details when the card itself is focused — not its inner buttons.
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onOpenDetails(show)
    }
  }

  return (
    <article
      className="show-card"
      onClick={handleDetailsClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Open details for ${show.title}`}
    >
      <div className="show-card__poster-wrap">
        {!imgLoaded && <div className="show-card__skeleton" aria-hidden="true" />}
        <img
          src={imgSrc}
          alt={`${show.title} poster`}
          className={`show-card__poster ${imgLoaded ? 'is-loaded' : ''}`}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={handleImageError}
        />

        <div className="show-card__overlay">
          <div className="show-card__overlay-top">
            <span className={`show-card__genre-pill show-card__genre-pill--${genreTone}`}>
              {show.genre}
            </span>
            <button
              type="button"
              className={`icon-btn icon-btn--glass show-card__watchlist ${isInWatchlist ? 'is-active' : ''}`}
              onClick={handleWatchlistClick}
              aria-label={
                isInWatchlist
                  ? `Remove from Watchlist: ${show.title}`
                  : `Add to Watchlist: ${show.title}`
              }
              aria-pressed={isInWatchlist}
              title={isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              {isInWatchlist ? <Check size={16} /> : <Plus size={16} />}
            </button>
          </div>

          <div className="show-card__overlay-center">
            <button
              type="button"
              className="show-card__play-badge"
              onClick={handlePlayClick}
              aria-label={`Play trailer for ${show.title}`}
              title={`Play trailer for ${show.title}`}
            >
              <Play size={22} fill="currentColor" aria-hidden="true" />
            </button>
          </div>

          <div className="show-card__overlay-bottom">
            <p className="show-card__overlay-title">{show.title}</p>
            <p className="show-card__overlay-meta">
              <span>{show.year}</span>
              <span className="dot" aria-hidden="true" />
              <span className="show-card__rating">
                <Star size={12} fill="#FBBF24" color="#FBBF24" aria-hidden="true" />
                {show.rating}
              </span>
            </p>
            <span className="show-card__details-hint">
              <Info size={13} aria-hidden="true" />
              View details
            </span>
          </div>
        </div>

        {show.isOriginal && <span className="show-card__badge">Original</span>}
      </div>

      <div className="show-card__info">
        <div className="show-card__info-top">
          <h3 className="show-card__title">{show.title}</h3>
          <span className="show-card__rating-inline">
            <Star size={13} fill="#FBBF24" color="#FBBF24" aria-hidden="true" />
            {show.rating}
          </span>
        </div>
        <p className="show-card__meta">
          <span>{show.year}</span>
          <span className="dot" aria-hidden="true" />
          <span className="show-card__meta-genre">{show.genre}</span>
        </p>

        {showProgress && typeof show.progress === 'number' && show.progress > 0 && (
          <>
            <div
              className="show-card__progress"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(show.progress)}
              aria-label={`Watched ${Math.round(show.progress)}% of ${show.title}`}
            >
              <div className="show-card__progress-track">
                <div
                  className="show-card__progress-bar"
                  style={{ width: `${Math.min(100, Math.max(0, show.progress))}%` }}
                />
              </div>
              <span className="show-card__progress-text">
                {Math.round(show.progress)}% watched
              </span>
            </div>
            {onResume && (
              <button
                type="button"
                className="show-card__resume"
                onClick={handleResumeClick}
                aria-label={`Resume watching ${show.title}`}
                title={`Resume watching ${show.title}`}
              >
                <Play size={13} fill="currentColor" aria-hidden="true" />
                <span>Resume Watching</span>
              </button>
            )}
          </>
        )}
      </div>
    </article>
  )
}

export default ShowCard
