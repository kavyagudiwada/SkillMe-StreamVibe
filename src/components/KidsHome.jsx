import { useMemo, useRef, useState } from 'react'
import {
  Heart,
  Lightbulb,
  Moon,
  PawPrint,
  Play,
  Rocket,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
} from 'lucide-react'
import KidsShowRow from './KidsShowRow.jsx'
import KidsShowCard from './KidsShowCard.jsx'
import KidsShowModal from './KidsShowModal.jsx'
import { kidsCategories, kidsShows, popularKidsShows } from '../data/kidsShows.js'

const CATEGORY_ICONS = {
  Sparkles,
  Rocket,
  Lightbulb,
  PawPrint,
  Moon,
}

/**
 * KidsHome
 * A bright, separate homepage for STREAMVIBE Kids. Uses React state for the
 * active category filter and favourite shows, and conditional rendering for
 * filtered rows, the empty favourites state, and the details modal.
 */
function KidsHome({ kidsWatchlist, onToggleFavourite }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedShow, setSelectedShow] = useState(null)
  const filtersRef = useRef(null)

  const showsByCategory = useMemo(
    () =>
      kidsCategories.slice(1).map((category) => ({
        ...category,
        shows: kidsShows.filter((show) => show.genre === category.name),
      })),
    [],
  )

  const favouriteShows = useMemo(
    () => kidsShows.filter((show) => kidsWatchlist.includes(show.id)),
    [kidsWatchlist],
  )

  const activeCategoryInfo = showsByCategory.find((c) => c.name === activeCategory) || null

  const featuredShow = popularKidsShows[0] || kidsShows[0]

  const scrollToFilters = () => {
    filtersRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="kids-page" id="kids-home">
      {/* Playful Featured-Show Kids Hero */}
      <section className="kids-hero kids-hero--featured" aria-labelledby="kids-hero-title">
        <div className="kids-hero__inner kids-hero__inner--featured">
          <div className="kids-hero__copy">
            <div className="kids-hero__badges">
              <span className="kids-hero__pill">
                <ShieldCheck size={15} aria-hidden="true" />
                <span>STREAMVIBE KIDS · Little Vibes, Big Adventures!</span>
              </span>
              <span className="kids-hero__age-badge">{featuredShow.ageGroup}</span>
            </div>

            <h1 className="kids-hero__brand" id="kids-hero-title">
              {featuredShow.title}
            </h1>
            <p className="kids-hero__text">{featuredShow.description}</p>

            <div className="kids-hero__actions">
              <button
                type="button"
                className="kids-btn kids-btn--primary"
                onClick={() => setSelectedShow(featuredShow)}
              >
                <Play size={18} fill="currentColor" aria-hidden="true" />
                <span>Watch Now</span>
              </button>
              <button type="button" className="kids-btn kids-btn--soft" onClick={scrollToFilters}>
                <Sparkles size={18} aria-hidden="true" />
                <span>Explore Shows</span>
              </button>
            </div>

            <div className="kids-hero__stats" aria-label="Kids catalogue highlights">
              <span>
                <Star size={14} fill="#f59e0b" color="#f59e0b" aria-hidden="true" />
                {featuredShow.rating} · {featuredShow.genre}
              </span>
              <span>
                <Smile size={14} aria-hidden="true" />
                12 cheerful shows
              </span>
              <span>
                <Heart size={14} aria-hidden="true" />
                {kidsWatchlist.length} favourites
              </span>
            </div>
          </div>

          <div className="kids-hero__artwork" aria-hidden="true">
            <div className="kids-hero__artwork-card">
              <img
                className="kids-hero__featured-img"
                src={featuredShow.poster}
                alt=""
              />
            </div>
            <span className="kids-hero__sticker kids-hero__sticker--star">⭐</span>
            <span className="kids-hero__sticker kids-hero__sticker--cloud">☁️</span>
            <span className="kids-hero__sticker kids-hero__sticker--sparkle">✨</span>
          </div>
        </div>
      </section>

      <div className="kids-content">
        {/* Interactive category filters */}
        <section
          className="kids-filters"
          id="kids-filters"
          ref={filtersRef}
          aria-labelledby="kids-filters-title"
        >
          <div className="kids-filters__header">
            <div>
              <p className="kids-row__eyebrow">Pick a Vibe</p>
              <h2 className="kids-filters__title" id="kids-filters-title">
                What shall we watch today?
              </h2>
            </div>
            <span className="kids-filters__count" aria-live="polite">
              {activeCategory === 'All'
                ? `${kidsShows.length} shows`
                : `${activeCategoryInfo?.shows.length || 0} in ${activeCategory}`}
            </span>
          </div>

          <div className="kids-filters__pills" role="group" aria-label="Filter kids shows by category">
            {kidsCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.icon] || Sparkles
              const isActive = activeCategory === category.name
              return (
                <button
                  key={category.name}
                  type="button"
                  className={`kids-filter kids-filter--${category.tone} ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(category.name)}
                  aria-pressed={isActive}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{category.name}</span>
                </button>
              )
            })}
          </div>
        </section>

        {activeCategory === 'All' ? (
          <>
            <KidsShowRow
              title="Popular Kids Shows"
              eyebrow="Everyone’s Favourites"
              shows={popularKidsShows}
              kidsWatchlist={kidsWatchlist}
              onToggleFavourite={onToggleFavourite}
              onOpenDetails={setSelectedShow}
              rowId="kids-row-popular"
            />

            {showsByCategory.map((category) => (
              <KidsShowRow
                key={category.name}
                title={category.name}
                eyebrow="Explore the Collection"
                shows={category.shows}
                kidsWatchlist={kidsWatchlist}
                onToggleFavourite={onToggleFavourite}
                onOpenDetails={setSelectedShow}
                rowId={`kids-row-${category.name.toLowerCase().replace(/[^a-z]+/g, '-')}`}
              />
            ))}
          </>
        ) : (
          <KidsShowRow
            title={`${activeCategory} Picks`}
            eyebrow="Filtered for You"
            shows={activeCategoryInfo?.shows || []}
            kidsWatchlist={kidsWatchlist}
            onToggleFavourite={onToggleFavourite}
            onOpenDetails={setSelectedShow}
            rowId="kids-row-filtered"
          />
        )}

        {/* Dedicated Kids Watchlist / Favourites section */}
        <section className="kids-favourites" id="kids-favourites" aria-labelledby="kids-favourites-title">
          <div className="kids-row__header">
            <div>
              <p className="kids-row__eyebrow">Your Little Collection</p>
              <h2 className="kids-row__title" id="kids-favourites-title">
                Kids Favourites
              </h2>
            </div>
            <span className="kids-favourites__badge">
              <Heart size={15} fill="currentColor" aria-hidden="true" />
              {kidsWatchlist.length} saved
            </span>
          </div>

          {favouriteShows.length > 0 ? (
            <div className="kids-favourites__grid">
              {favouriteShows.map((show) => (
                <div className="kids-row__item" key={show.id}>
                  <KidsShowCard
                    show={show}
                    isFavourite={true}
                    onToggleFavourite={onToggleFavourite}
                    onOpenDetails={setSelectedShow}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="kids-empty">
              <div className="kids-empty__art" aria-hidden="true">
                <Heart size={30} />
              </div>
              <h3 className="kids-empty__title">No favourites yet!</h3>
              <p className="kids-empty__text">
                Tap the heart on any show to save it to your very own Kids Favourites list.
              </p>
              <button type="button" className="kids-btn kids-btn--primary" onClick={scrollToFilters}>
                <Sparkles size={16} aria-hidden="true" />
                <span>Find a Show</span>
              </button>
            </div>
          )}
        </section>

        <p className="kids-footnote">
          <ShieldCheck size={15} aria-hidden="true" />
          <span>
            All shows are age-labelled for families. Grown-ups can leave Kids Mode using the exit
            button at the top.
          </span>
        </p>
      </div>

      <KidsShowModal
        show={selectedShow}
        isFavourite={selectedShow ? kidsWatchlist.includes(selectedShow.id) : false}
        onToggleFavourite={onToggleFavourite}
        onClose={() => setSelectedShow(null)}
      />
    </div>
  )
}

export default KidsHome
