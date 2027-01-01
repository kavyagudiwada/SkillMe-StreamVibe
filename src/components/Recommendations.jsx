import { Sparkles } from 'lucide-react'
import ShowRow from './ShowRow.jsx'

/**
 * Recommendations
 * Displays shows aligned with the genres in the user's watchlist,
 * excluding anything already saved.
 */
function Recommendations({
  shows,
  likedGenres,
  watchlist,
  onToggleWatchlist,
  onOpenDetails,
  onPlayTrailer,
  onDiscoverShows,
}) {
  const hasTasteProfile = likedGenres.length > 0

  return (
    <section
      className="recommendations"
      id="recommendations"
      aria-labelledby="recommendations-heading"
    >
      <div className="section-header">
        <div>
          <p className="section-eyebrow">Tailored for You</p>
          <h2 className="section-title" id="recommendations-heading">
            Because You Like...
          </h2>
          <p className="section-subtitle">
            {hasTasteProfile
              ? `Inspired by your love for ${likedGenres.join(', ')} — picked just for you.`
              : 'Save a few shows to your watchlist and we’ll learn what you love.'}
          </p>
        </div>
      </div>

      {shows.length > 0 ? (
        <ShowRow
          title="Because You Like..."
          eyebrow="Personalised Picks"
          shows={shows}
          watchlist={watchlist}
          onToggleWatchlist={onToggleWatchlist}
          onOpenDetails={onOpenDetails}
          onPlayTrailer={onPlayTrailer}
          rowId="row-recommendations"
        />
      ) : (
        <div className="empty-state empty-state--recommendations">
          <div className="empty-state__icon" aria-hidden="true">
            <Sparkles size={24} />
          </div>
          <p className="empty-state__title">
            {hasTasteProfile
              ? 'You’ve seen everything we can match'
              : 'Your recommendations are warming up'}
          </p>
          <p className="empty-state__text">
            {hasTasteProfile
              ? 'You’ve saved every matching title in this genre — explore something new while we refresh your picks.'
              : 'Add a show to your watchlist and we’ll suggest stories based on the genres you enjoy.'}
          </p>
          <button
            type="button"
            className="btn btn--secondary empty-state__cta"
            onClick={onDiscoverShows}
          >
            <Sparkles size={16} aria-hidden="true" />
            <span>Discover Shows</span>
          </button>
        </div>
      )}
    </section>
  )
}

export default Recommendations
