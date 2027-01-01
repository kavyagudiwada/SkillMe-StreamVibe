import { useMemo, useState } from 'react'
import { Compass, Heart, Moon, Search, Smile, Sparkles, X } from 'lucide-react'
import ShowRow from './ShowRow.jsx'
import { matchesGenre } from '../utils/catalog.js'

const MOODS = [
  {
    id: 'Adventure',
    label: 'Adventure',
    hint: 'Big worlds & bold journeys',
    genres: ['Adventure', 'Action', 'Sci-Fi'],
    Icon: Compass,
    tone: 'amber',
  },
  {
    id: 'Feel-Good',
    label: 'Feel-Good',
    hint: 'Bright, warm & funny',
    genres: ['Comedy', 'Romance'],
    Icon: Smile,
    tone: 'teal',
  },
  {
    id: 'Mystery',
    label: 'Mystery',
    hint: 'Clues, twists & suspense',
    genres: ['Mystery', 'Thriller'],
    Icon: Search,
    tone: 'cyan',
  },
  {
    id: 'Chill',
    label: 'Chill',
    hint: 'Slow down & settle in',
    genres: ['Drama', 'Romance', 'Documentary'],
    Icon: Moon,
    tone: 'violet',
  },
]

/**
 * MoodMatch
 * Lets viewers pick a mood and discover matching titles using the existing
 * ShowRow and ShowCard components. Includes a clear selection option.
 */
function MoodMatch({
  shows,
  watchlist,
  onToggleWatchlist,
  onOpenDetails,
  onPlayTrailer,
}) {
  const [selectedMood, setSelectedMood] = useState(null)

  const activeMood = MOODS.find((mood) => mood.id === selectedMood) || null

  const moodShows = useMemo(() => {
    if (!activeMood) return []
    const seen = new Set()
    return shows.filter((show) => {
      if (seen.has(show.id)) return false
      const matched = activeMood.genres.some((genre) => matchesGenre(show, genre))
      if (matched) seen.add(show.id)
      return matched
    })
  }, [activeMood, shows])

  return (
    <section className="moodmatch" id="moodmatch" aria-labelledby="moodmatch-heading">
      <div className="section-header section-header--row">
        <div>
          <p className="section-eyebrow">MoodMatch Discovery</p>
          <h2 className="section-title" id="moodmatch-heading">
            What are you in the mood for?
          </h2>
          <p className="section-subtitle">
            {activeMood
              ? `${activeMood.label} picks tuned to ${activeMood.genres.join(', ')} — ${moodShows.length} titles found.`
              : 'Pick a mood and we’ll match the catalogue to your vibe.'}
          </p>
        </div>
        {activeMood && (
          <button
            type="button"
            className="btn btn--ghost moodmatch__clear"
            onClick={() => setSelectedMood(null)}
            aria-label="Clear mood selection"
          >
            <X size={16} aria-hidden="true" />
            <span>Clear Mood</span>
          </button>
        )}
      </div>

      <div className="moodmatch__options" role="group" aria-label="Mood options">
        {MOODS.map(({ id, label, hint, genres, Icon, tone }) => {
          const isActive = selectedMood === id
          return (
            <button
              key={id}
              type="button"
              className={`mood-card mood-card--${tone} ${isActive ? 'is-active' : ''}`}
              onClick={() => setSelectedMood(isActive ? null : id)}
              aria-pressed={isActive}
              aria-label={`${label} mood: ${hint}`}
            >
              <span className="mood-card__glow" aria-hidden="true" />
              <span className="mood-card__icon" aria-hidden="true">
                {isActive ? <Sparkles size={20} /> : <Icon size={20} />}
              </span>
              <span className="mood-card__body">
                <span className="mood-card__label">{label}</span>
                <span className="mood-card__hint">{hint}</span>
                <span className="mood-card__genres">{genres.join(' · ')}</span>
              </span>
            </button>
          )
        })}
      </div>

      {activeMood ? (
        moodShows.length > 0 ? (
          <ShowRow
            title={`${activeMood.label} Picks`}
            eyebrow="Matched to Your Mood"
            shows={moodShows}
            watchlist={watchlist}
            onToggleWatchlist={onToggleWatchlist}
            onOpenDetails={onOpenDetails}
            onPlayTrailer={onPlayTrailer}
            rowId="row-moodmatch"
          />
        ) : (
          <div className="empty-state empty-state--moodmatch">
            <div className="empty-state__icon" aria-hidden="true">
              <Sparkles size={24} />
            </div>
            <p className="empty-state__title">No matches for this mood yet</p>
            <p className="empty-state__text">
              Try another mood or clear your selection to explore the full catalogue.
            </p>
            <button
              type="button"
              className="btn btn--secondary empty-state__cta"
              onClick={() => setSelectedMood(null)}
            >
              <Heart size={16} aria-hidden="true" />
              <span>Clear Mood</span>
            </button>
          </div>
        )
      ) : (
        <div className="moodmatch__placeholder" aria-live="polite">
          <Sparkles size={16} aria-hidden="true" />
          <span>Select a mood above to reveal your personalised picks.</span>
        </div>
      )}
    </section>
  )
}

export default MoodMatch
