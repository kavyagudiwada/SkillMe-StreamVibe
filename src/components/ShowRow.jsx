import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ShowCard from './ShowCard.jsx'

/**
 * ShowRow
 * Receives title and shows through props (no hardcoded show data).
 * Renders cards using .map() with unique keys.
 */
function ShowRow({
  title,
  eyebrow,
  shows,
  onToggleWatchlist,
  watchlist,
  onOpenDetails,
  onPlayTrailer,
  onResume,
  showProgress = false,
  rowId,
}) {
  const scrollerRef = useRef(null)

  const scroll = (direction) => {
    const node = scrollerRef.current
    if (!node) return
    const amount = Math.round(node.clientWidth * 0.72)
    node.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    })
  }

  if (!shows || shows.length === 0) {
    return null
  }

  return (
    <section className="show-row" aria-labelledby={rowId}>
      <div className="show-row__header">
        <div className="show-row__heading">
          {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
          <h2 className="show-row__title" id={rowId}>
            {title}
          </h2>
        </div>
        <div className="show-row__controls">
          <button
            type="button"
            className="icon-btn icon-btn--outline show-row__arrow"
            onClick={() => scroll('left')}
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="icon-btn icon-btn--outline show-row__arrow"
            onClick={() => scroll('right')}
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="show-row__scroller" ref={scrollerRef} tabIndex={0} aria-label={`${title} list`}>
        <div className="show-row__track">
          {shows.map((show) => (
            <div className="show-row__item" key={show.id}>
              <ShowCard
                show={show}
                onToggleWatchlist={onToggleWatchlist}
                isInWatchlist={watchlist.includes(show.id)}
                onOpenDetails={onOpenDetails}
                onPlayTrailer={onPlayTrailer}
                onResume={onResume}
                showProgress={showProgress}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ShowRow
