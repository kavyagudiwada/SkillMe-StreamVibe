import { useCallback, useEffect, useRef, useState } from 'react'
import { X, Play, Plus, Check, Star, Clock, Calendar, Shield, Film } from 'lucide-react'

const FALLBACK_POSTER =
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80'

/**
 * ShowModal
 * Reusable details modal driven entirely by props.
 * Rendered conditionally by App.jsx whenever selectedShow is not null.
 */
function ShowModal({ show, isInWatchlist, onToggleWatchlist, onClose, onPlay }) {
  const [isClosing, setIsClosing] = useState(false)
  const modalRef = useRef(null)
  const closeButtonRef = useRef(null)
  const closeTimerRef = useRef(null)
  const isClosingRef = useRef(false)

  const requestClose = useCallback(() => {
    if (isClosingRef.current) return
    isClosingRef.current = true
    setIsClosing(true)
    closeTimerRef.current = window.setTimeout(() => {
      onClose()
    }, 220)
  }, [onClose])

  const requestCloseRef = useRef(requestClose)
  requestCloseRef.current = requestClose

  useEffect(() => {
    // Do not attach global listeners while no show is selected.
    if (!show) return undefined

    isClosingRef.current = false
    setIsClosing(false)
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 50)
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') requestCloseRef.current()
    }
    // Outside clicks close the modal without blocking page scrolling.
    const handleOutsidePointer = (event) => {
      if (!modalRef.current?.contains(event.target)) {
        event.preventDefault()
        event.stopPropagation()
        requestCloseRef.current()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('mousedown', handleOutsidePointer, true)
    window.addEventListener('click', handleOutsidePointer, true)

    return () => {
      window.clearTimeout(focusTimer)
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('mousedown', handleOutsidePointer, true)
      window.removeEventListener('click', handleOutsidePointer, true)
    }
  }, [show?.id])

  // Conditional rendering: show nothing until a show is selected.
  if (!show) return null

  const watchlistLabel = isInWatchlist
    ? `Remove from Watchlist: ${show.title}`
    : `Add to Watchlist: ${show.title}`

  return (
    <div
      className={`modal-backdrop ${isClosing ? 'is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${show.title} details`}
    >
      <div className={`modal modal--details ${isClosing ? 'is-closing' : ''}`} ref={modalRef}>
        <button
          type="button"
          className="icon-btn icon-btn--glass modal__close-float"
          onClick={requestClose}
          aria-label="Close"
          title="Close"
          ref={closeButtonRef}
        >
          <X size={20} />
        </button>

        <div className="details-hero">
          <img
            src={show.backdrop || show.poster}
            alt={`${show.title} backdrop`}
            className="details-hero__backdrop"
            onError={(event) => {
              event.currentTarget.src = FALLBACK_POSTER
            }}
          />
          <div className="details-hero__overlay" />
          <div className="details-hero__content">
            <p className="details-hero__eyebrow">
              {show.isOriginal ? 'StreamVibe Original' : 'Featured Pick'}
            </p>
            <h2 className="details-hero__title">{show.title}</h2>
            <div className="details-hero__meta">
              <span className="details-meta">
                <Star size={14} fill="#FBBF24" color="#FBBF24" aria-hidden="true" />
                {show.rating}
              </span>
              <span className="details-meta">
                <Calendar size={14} aria-hidden="true" />
                {show.year}
              </span>
              <span className="details-meta">
                <Clock size={14} aria-hidden="true" />
                {show.duration || 'Feature'}
              </span>
              <span className="details-meta">
                <Shield size={14} aria-hidden="true" />
                {show.maturity || 'PG-13'}
              </span>
            </div>
          </div>
        </div>

        <div className="details-body">
          <div className="details-body__main">
            <div className="details-tags">
              <span className="details-tag details-tag--accent">{show.genre}</span>
              {show.isOriginal && <span className="details-tag">Original</span>}
              {show.trending && <span className="details-tag details-tag--cyan">Trending</span>}
              {show.hiddenGem && <span className="details-tag">Hidden Gem</span>}
            </div>

            <p className="details-description">{show.description}</p>

            <div className="details-actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onPlay(show)}
                aria-label={`Play trailer for ${show.title}`}
              >
                <Play size={18} fill="currentColor" aria-hidden="true" />
                <span>Play Trailer</span>
              </button>

              <button
                type="button"
                className={`btn btn--secondary btn--watchlist ${isInWatchlist ? 'is-active' : ''}`}
                onClick={() => onToggleWatchlist(show.id)}
                aria-label={watchlistLabel}
                aria-pressed={isInWatchlist}
                title={watchlistLabel}
              >
                {isInWatchlist ? (
                  <Check size={18} aria-hidden="true" />
                ) : (
                  <Plus size={18} aria-hidden="true" />
                )}
                <span>{isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}</span>
              </button>

              <button type="button" className="btn btn--ghost" onClick={requestClose}>
                Close
              </button>
            </div>
          </div>

          <div className="details-body__side">
            <div className="details-fact">
              <span className="details-fact__label">Genre</span>
              <span className="details-fact__value">{show.genre}</span>
            </div>
            <div className="details-fact">
              <span className="details-fact__label">Release Year</span>
              <span className="details-fact__value">{show.year}</span>
            </div>
            <div className="details-fact">
              <span className="details-fact__label">Rating</span>
              <span className="details-fact__value">{show.rating} / 10</span>
            </div>
            <div className="details-fact">
              <span className="details-fact__label">Duration</span>
              <span className="details-fact__value">{show.duration || 'Feature'}</span>
            </div>
            <div className="details-fact">
              <span className="details-fact__label">Maturity</span>
              <span className="details-fact__value">{show.maturity || 'PG-13'}</span>
            </div>
            <div className="details-fact">
              <span className="details-fact__label">Format</span>
              <span className="details-fact__value">
                <Film size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} aria-hidden="true" />
                {show.episodes || 'Feature Film'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShowModal
