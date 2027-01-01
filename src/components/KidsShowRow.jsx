import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import KidsShowCard from './KidsShowCard.jsx'

/**
 * KidsShowRow
 * Horizontal scroller of KidsShowCard items rendered with .map() and unique keys.
 */
function KidsShowRow({
  title,
  eyebrow,
  shows,
  kidsWatchlist,
  onToggleFavourite,
  onOpenDetails,
  rowId,
}) {
  const scrollerRef = useRef(null)

  if (!shows || shows.length === 0) return null

  const scroll = (direction) => {
    const node = scrollerRef.current
    if (!node) return
    const amount = Math.round(node.clientWidth * 0.78)
    node.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    })
  }

  return (
    <section className="kids-row" aria-labelledby={rowId}>
      <div className="kids-row__header">
        <div>
          {eyebrow && <p className="kids-row__eyebrow">{eyebrow}</p>}
          <h2 className="kids-row__title" id={rowId}>
            {title}
          </h2>
        </div>
        <div className="kids-row__controls">
          <button
            type="button"
            className="kids-row__arrow"
            onClick={() => scroll('left')}
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="kids-row__arrow"
            onClick={() => scroll('right')}
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="kids-row__scroller" ref={scrollerRef} tabIndex={0} aria-label={`${title} list`}>
        <div className="kids-row__track">
          {shows.map((show) => (
            <div className="kids-row__item" key={show.id}>
              <KidsShowCard
                show={show}
                isFavourite={kidsWatchlist.includes(show.id)}
                onToggleFavourite={onToggleFavourite}
                onOpenDetails={onOpenDetails}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default KidsShowRow
