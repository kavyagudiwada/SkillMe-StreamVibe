import { Play, Info, Volume2, Star } from 'lucide-react'

const FALLBACK_BACKDROP =
  'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1800&q=80'

/**
 * Hero
 * Cinematic featured section for "THE LAST HORIZON".
 * Receives featured show data and handlers via props.
 */
function Hero({
  featured,
  onPlay,
  onMoreInfo,
  featuredIndex = 0,
  featuredTotal = 1,
  featuredItems = [],
  onSelectFeatured,
}) {
  const backdrop = featured?.backdrop || featured?.poster || FALLBACK_BACKDROP
  const indexLabel = String(featuredIndex + 1).padStart(2, '0')
  const totalLabel = String(featuredTotal).padStart(2, '0')

  return (
    <section className="hero" id="home" aria-label="Featured show">
      <div className="hero__media" aria-hidden="true">
        <img
          src={backdrop}
          alt=""
          className="hero__backdrop"
          onError={(event) => {
            event.currentTarget.src = FALLBACK_BACKDROP
          }}
        />
        <div className="hero__overlay hero__overlay--main" />
        <div className="hero__overlay hero__overlay--left" />
        <div className="hero__overlay hero__overlay--bottom" />
        <div className="hero__ambient hero__ambient--violet" />
        <div className="hero__ambient hero__ambient--cyan" />
        <div className="hero__grain" />
      </div>

      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow hero-anim" style={{ '--delay': '0.05s' }}>
            <span className="hero__eyebrow-line" aria-hidden="true" />
            <span className="hero__eyebrow-badge">Original Series</span>
            <span className="hero__eyebrow-text">A StreamVibe Premiere</span>
          </p>

          <p className="hero__kicker hero-anim" style={{ '--delay': '0.12s' }}>
            {featured.title === 'The Last Horizon'
              ? 'Beyond the edge of every map.'
              : 'A story worth getting lost in.'}
          </p>

          <h1 className="hero__title hero-anim" style={{ '--delay': '0.2s' }}>
            {featured.title === 'The Last Horizon' ? (
              <>
                <span className="hero__title-line">THE LAST</span>
                <span className="hero__title-line hero__title-line--accent">HORIZON</span>
              </>
            ) : (
              <span className="hero__title-line hero__title-line--accent">{featured.title}</span>
            )}
          </h1>

          <div className="hero__meta hero-anim" style={{ '--delay': '0.32s' }}>
            <span className="hero__meta-rating">
              <Star size={14} fill="#FBBF24" color="#FBBF24" aria-hidden="true" />
              {featured.rating}
            </span>
            <span className="hero__meta-dot" aria-hidden="true" />
            <span>{featured.year}</span>
            <span className="hero__meta-dot" aria-hidden="true" />
            <span className="hero__meta-pill">{featured.maturity || 'PG-13'}</span>
            <span className="hero__meta-dot" aria-hidden="true" />
            <span>{featured.duration || '2h 18m'}</span>
            <span className="hero__meta-dot" aria-hidden="true" />
            <span className="hero__meta-genre">{featured.genre}</span>
          </div>

          <p className="hero__description hero-anim" style={{ '--delay': '0.42s' }}>
            {featured.description}
          </p>

          <div className="hero__actions hero-anim" style={{ '--delay': '0.54s' }}>
            <button type="button" className="btn btn--primary" onClick={onPlay}>
              <Play size={18} fill="currentColor" aria-hidden="true" />
              <span>Play Trailer</span>
            </button>
            <button type="button" className="btn btn--secondary" onClick={onMoreInfo}>
              <Info size={18} aria-hidden="true" />
              <span>More Info</span>
            </button>
          </div>

          <div className="hero__foot hero-anim" style={{ '--delay': '0.66s' }}>
            <div className="hero__indicator" aria-label={`Featured ${indexLabel} of ${totalLabel}`}>
              <span className="hero__indicator-current">{indexLabel}</span>
              <span className="hero__indicator-divider" aria-hidden="true" />
              <span className="hero__indicator-total">{totalLabel}</span>
            </div>

            <div className="hero__featured-nav" aria-label="Featured picks">
              {featuredItems.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`hero__featured-dot ${index === featuredIndex ? 'is-active' : ''}`}
                  onClick={() => onSelectFeatured(index)}
                  aria-label={`Show featured ${index + 1}: ${item.title}`}
                  aria-pressed={index === featuredIndex}
                >
                  <span className="hero__featured-dot-bar" />
                  <span className="hero__featured-dot-label">{String(index + 1).padStart(2, '0')}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="hero__panel hero-anim" style={{ '--delay': '0.36s' }}>
          <div className="hero__panel-card">
            <div className="hero__panel-media">
              <img
                src={featured.poster}
                alt={`${featured.title} featured poster`}
                className="hero__panel-poster"
                onError={(event) => {
                  event.currentTarget.src = FALLBACK_BACKDROP
                }}
              />
              <div className="hero__panel-media-overlay" />
              <button
                type="button"
                className="hero__panel-play"
                onClick={onPlay}
                aria-label={`Play trailer for ${featured.title}`}
              >
                <span className="hero__panel-play-ring">
                  <Play size={28} fill="currentColor" />
                </span>
                <span className="hero__panel-play-text">Play Trailer</span>
              </button>
              <div className="hero__panel-sound" aria-hidden="true">
                <Volume2 size={16} />
                <span>Cinematic Preview</span>
              </div>
            </div>
            <div className="hero__panel-body">
              <p className="hero__panel-label">Featured Selection</p>
              <div className="hero__panel-row">
                <div>
                  <p className="hero__panel-title">{featured.title}</p>
                  <p className="hero__panel-sub">{featured.episodes || 'Limited Series'}</p>
                </div>
                <div className="hero__panel-score">
                  <span className="hero__panel-score-value">{featured.rating}</span>
                  <span className="hero__panel-score-label">IMDb</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll to explore</span>
      </div>

      {/* Compact native HTML5 trailer band just below the hero fold */}
      <div className="hero__trailer-band hero-anim" style={{ '--delay': '0.72s' }}>
        <div className="hero__trailer-band-inner">
          <div className="hero__trailer-copy">
            <p className="section-eyebrow">Featured Trailer</p>
            <h2 className="hero__trailer-title">{featured.title}</h2>
            <p className="hero__trailer-note">
              A native HTML5 preview of the StreamVibe original. Press play for the full cinema
              player experience.
            </p>
            <button type="button" className="btn btn--ghost" onClick={onPlay}>
              <Play size={15} fill="currentColor" aria-hidden="true" />
              <span>Open cinema player</span>
            </button>
          </div>
          <div className="hero__trailer-player-wrap">
            <video
              className="hero__inline-video-player"
              controls
              preload="metadata"
              poster={featured.poster}
              aria-label={`${featured.title} featured trailer preview`}
            >
              <source src={featured.trailer || '/videos/trailer.mp4'} type="video/mp4" />
              Your browser does not support the HTML5 video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
