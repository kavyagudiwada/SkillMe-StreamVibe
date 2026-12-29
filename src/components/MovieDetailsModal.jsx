import { useEffect, useRef } from 'react'
import { X, Play, Plus, Check, Star, Clock, Calendar, Shield } from 'lucide-react'

const FALLBACK_POSTER =
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80'

function MovieDetailsModal({ show, isOpen, onClose, onPlay, onToggleWatchlist, isInWatchlist }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    const timer = window.setTimeout(() => closeRef.current?.focus(), 50)
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen || !show) return null

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${show.title} details`}
      onMouseDown={handleBackdropClick}
    >
      <div className="modal modal--details">
        <button
          type="button"
          className="icon-btn icon-btn--glass modal__close-float"
          onClick={onClose}
          aria-label="Close details"
          ref={closeRef}
        >
          <X size={20} />
        </button>

        <div className="details-hero">
          <img
            src={show.backdrop || show.poster}
            alt=""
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
              <span className="details-tag">{show.genre}</span>
              {show.isOriginal && <span className="details-tag details-tag--accent">Original</span>}
              {show.trending && <span className="details-tag details-tag--cyan">Trending</span>}
            </div>
            <p className="details-description">{show.description}</p>
            <div className="details-actions">
              <button type="button" className="btn btn--primary" onClick={onPlay}>
                <Play size={18} fill="currentColor" aria-hidden="true" />
                <span>Play Trailer</span>
              </button>
              <button
                type="button"
                className={`btn btn--secondary ${isInWatchlist ? 'is-active' : ''}`}
                onClick={() => onToggleWatchlist(show.id)}
                aria-pressed={isInWatchlist}
              >
                {isInWatchlist ? <Check size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
                <span>{isInWatchlist ? 'In My List' : 'Add to My List'}</span>
              </button>
            </div>
          </div>
          <div className="details-body__side">
            <div className="details-fact">
              <span className="details-fact__label">Format</span>
              <span className="details-fact__value">{show.episodes || 'Feature Film'}</span>
            </div>
            <div className="details-fact">
              <span className="details-fact__label">Genre</span>
              <span className="details-fact__value">{show.genre}</span>
            </div>
            <div className="details-fact">
              <span className="details-fact__label">Rating</span>
              <span className="details-fact__value">{show.rating} / 10</span>
            </div>
            <div className="details-fact">
              <span className="details-fact__label">Vibe</span>
              <span className="details-fact__value">Cinematic, immersive, premium</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetailsModal
