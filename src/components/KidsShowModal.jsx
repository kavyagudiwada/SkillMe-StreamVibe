import { useCallback, useEffect, useRef, useState } from 'react'
import { X, Heart, Star, Clock, ShieldCheck, Sparkles } from 'lucide-react'

/**
 * KidsShowModal
 * Playful details modal for a selected kids show. Conditionally rendered
 * by KidsHome whenever selectedShow is not null.
 */
function KidsShowModal({ show, isFavourite, onToggleFavourite, onClose }) {
  const [isClosing, setIsClosing] = useState(false)
  const modalRef = useRef(null)
  const closeButtonRef = useRef(null)
  const closeTimerRef = useRef(null)
  const isClosingRef = useRef(false)

  const requestClose = useCallback(() => {
    if (isClosingRef.current) return
    isClosingRef.current = true
    setIsClosing(true)
    closeTimerRef.current = window.setTimeout(onClose, 200)
  }, [onClose])

  const requestCloseRef = useRef(requestClose)
  requestCloseRef.current = requestClose

  useEffect(() => {
    if (!show) return undefined

    isClosingRef.current = false
    setIsClosing(false)
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 50)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') requestCloseRef.current()
    }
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

  if (!show) return null

  return (
    <div
      className={`kids-modal-backdrop ${isClosing ? 'is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="kids-modal-title"
    >
      <div
        className={`kids-modal ${isClosing ? 'is-closing' : ''}`}
        style={{ '--kid-accent': show.accent || '#8b5cf6' }}
        ref={modalRef}
      >
        <button
          type="button"
          className="kids-modal__close"
          onClick={requestClose}
          aria-label="Close kids show details"
          ref={closeButtonRef}
        >
          <X size={20} />
        </button>

        <div className="kids-modal__art">
          <img src={show.poster} alt={`${show.title} colourful illustration`} />
          <span className="kids-card__age">
            <ShieldCheck size={13} aria-hidden="true" />
            {show.ageGroup}
          </span>
          <span className="kids-modal__emoji" aria-hidden="true">
            {show.emoji || '✨'}
          </span>
        </div>

        <div className="kids-modal__body">
          <p className="kids-modal__eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            {show.genre}
          </p>
          <h2 className="kids-modal__title" id="kids-modal-title">
            {show.title}
          </h2>

          <div className="kids-modal__meta">
            <span>
              <Star size={14} fill="#f59e0b" color="#f59e0b" aria-hidden="true" />
              {show.rating} / 5
            </span>
            <span>
              <Clock size={14} aria-hidden="true" />
              {show.duration}
            </span>
            <span>{show.episodes}</span>
          </div>

          <p className="kids-modal__description">{show.description}</p>

          <div className="kids-modal__parent-note">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>Parent guide: {show.ageGroup} — gentle, kid-friendly storytelling.</span>
          </div>

          <div className="kids-modal__actions">
            <button
              type="button"
              className={`kids-btn kids-btn--primary ${isFavourite ? 'is-active' : ''}`}
              onClick={() => onToggleFavourite(show.id)}
              aria-pressed={isFavourite}
            >
              <Heart size={17} fill={isFavourite ? 'currentColor' : 'none'} />
              <span>{isFavourite ? 'Remove from Kids Favourites' : 'Add to Kids Favourites'}</span>
            </button>
            <button type="button" className="kids-btn kids-btn--soft" onClick={requestClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default KidsShowModal
