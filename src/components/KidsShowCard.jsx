import { useState } from 'react'
import { Heart, Star, ShieldCheck, Sparkles } from 'lucide-react'

const FALLBACK_POSTER = '/kids/rainbow.svg'

/**
 * KidsShowCard
 * Rounded, playful card for STREAMVIBE Kids. All data arrives through props.
 */
function KidsShowCard({ show, isFavourite, onToggleFavourite, onOpenDetails }) {
  const [imgSrc, setImgSrc] = useState(show.poster)

  const handleFavouriteClick = (event) => {
    event.stopPropagation()
    onToggleFavourite(show.id)
  }

  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onOpenDetails(show)
    }
  }

  return (
    <article
      className="kids-card"
      style={{ '--kid-accent': show.accent || '#8b5cf6' }}
      onClick={() => onOpenDetails(show)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Open details for ${show.title}`}
    >
      <div className="kids-card__art">
        <img
          src={imgSrc}
          alt={`${show.title} colourful illustration`}
          className="kids-card__poster"
          loading="lazy"
          onError={() => {
            if (imgSrc !== FALLBACK_POSTER) setImgSrc(FALLBACK_POSTER)
          }}
        />
        <span className="kids-card__age" aria-label={`Age appropriate for ${show.ageGroup}`}>
          <ShieldCheck size={13} aria-hidden="true" />
          {show.ageGroup}
        </span>
        <button
          type="button"
          className={`kids-card__favourite ${isFavourite ? 'is-active' : ''}`}
          onClick={handleFavouriteClick}
          aria-pressed={isFavourite}
          aria-label={
            isFavourite
              ? `Remove from Kids Favourites: ${show.title}`
              : `Add to Kids Favourites: ${show.title}`
          }
          title={isFavourite ? 'Remove from Kids Favourites' : 'Add to Kids Favourites'}
        >
          <Heart size={18} fill={isFavourite ? 'currentColor' : 'none'} />
        </button>
        <span className="kids-card__emoji" aria-hidden="true">
          {show.emoji || '✨'}
        </span>
      </div>

      <div className="kids-card__body">
        <div className="kids-card__top">
          <h3 className="kids-card__title">{show.title}</h3>
          <span className="kids-card__rating" aria-label={`Rated ${show.rating} out of 5`}>
            <Star size={13} fill="#f59e0b" color="#f59e0b" aria-hidden="true" />
            {show.rating}
          </span>
        </div>
        <p className="kids-card__genre">{show.genre}</p>
        <p className="kids-card__description">{show.description}</p>
        <span className="kids-card__cta">
          <Sparkles size={13} aria-hidden="true" />
          <span>Explore show</span>
        </span>
      </div>
    </article>
  )
}

export default KidsShowCard
