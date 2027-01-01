import { useEffect, useRef, useState } from 'react'
import {
  Search,
  Bell,
  Menu,
  X,
  Play,
  Sparkles,
  Bookmark,
  Heart,
  Lock,
  Smile,
} from 'lucide-react'

const NAV_ITEMS = ['Home', 'Discover', 'Series', 'Movies', 'My List', 'Kids']

function Navbar({
  activeSection,
  onNavigate,
  searchQuery,
  onSearchChange,
  watchlistCount,
  isKidsMode = false,
  kidsWatchlistCount = 0,
  onRequestExitKids,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const notifRef = useRef(null)

  useEffect(() => {
    if (!notificationsOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setNotificationsOpen(false)
    }
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotificationsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('mousedown', handleClickOutside)
    }
  }, [notificationsOpen])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return undefined

    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMobileOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [mobileOpen])

  const handleNavClick = (item) => {
    onNavigate(item)
    setMobileOpen(false)
  }

  const handleSearchToggle = () => {
    setSearchOpen((prev) => {
      const next = !prev
      if (!next) {
        onSearchChange('')
      }
      return next
    })
  }

  return (
    <header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${isKidsMode ? 'navbar--kids' : ''}`}
    >
      <div className="navbar__inner">
        <a
          className="navbar__brand"
          href="#home"
          aria-label={isKidsMode ? 'StreamVibe Kids home' : 'StreamVibe home'}
          onClick={(event) => {
            event.preventDefault()
            handleNavClick(isKidsMode ? 'Kids' : 'Home')
          }}
        >
          <span className="navbar__logo-mark" aria-hidden="true">
            <span className="navbar__logo-orbit" />
            {isKidsMode ? <Smile size={20} /> : <Play size={16} fill="currentColor" className="navbar__logo-play" />}
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">
              STREAMVIBE{isKidsMode && <span className="navbar__brand-kids"> Kids</span>}
            </span>
            <span className="navbar__brand-tagline">
              {isKidsMode ? 'Little Vibes, Big Adventures!' : 'Beyond the Screen'}
            </span>
          </span>
        </a>

        <nav className={`navbar__nav ${mobileOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className={`navbar__link ${activeSection === item ? 'is-active' : ''} ${
                    item === 'Kids' ? 'navbar__link--kids' : ''
                  }`}
                  onClick={() => handleNavClick(item)}
                  aria-current={activeSection === item ? 'page' : undefined}
                >
                  {item === 'Kids' && <Sparkles size={15} aria-hidden="true" />}
                  <span className="navbar__link-label">{item}</span>
                  {item === 'My List' && watchlistCount > 0 && (
                    <span className="navbar__count" aria-label={`${watchlistCount} items in My List`}>
                      {watchlistCount}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          {isKidsMode ? (
            <>
              <div
                className="navbar__kids-profile"
                role="status"
                aria-label={`Kids Profile active, ${kidsWatchlistCount} ${
                  kidsWatchlistCount === 1 ? 'favourite' : 'favourites'
                } saved`}
              >
                <span className="navbar__kids-avatar" aria-hidden="true">
                  <Smile size={20} />
                </span>
                <span className="navbar__kids-profile-text">
                  <span className="navbar__kids-profile-name">Kids Profile</span>
                  <span className="navbar__kids-profile-count">
                    <Heart size={11} fill="currentColor" aria-hidden="true" />
                    {kidsWatchlistCount}
                  </span>
                </span>
              </div>
              <button
                type="button"
                className="navbar__kids-exit"
                onClick={onRequestExitKids}
                aria-label="Exit Kids Mode (grown-up check)"
                title="Exit Kids Mode"
              >
                <Lock size={15} aria-hidden="true" />
                <span>Exit Kids Mode</span>
              </button>
            </>
          ) : (
            <>
          <div className={`navbar__search ${searchOpen ? 'is-open' : ''}`}>
            <button
              type="button"
              className="icon-btn navbar__action-btn"
              onClick={handleSearchToggle}
              aria-label={searchOpen ? 'Close search' : 'Open search'}
              aria-expanded={searchOpen}
              aria-controls="navbar-search-input"
            >
              <Search size={20} />
            </button>
            <label className="navbar__search-label" htmlFor="navbar-search-input">
              <span className="sr-only">Search shows by title or genre</span>
              <input
                id="navbar-search-input"
                type="search"
                className="navbar__search-input"
                placeholder="Search titles, genres..."
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                tabIndex={searchOpen ? 0 : -1}
                aria-hidden={!searchOpen}
              />
            </label>
          </div>

          <button
            type="button"
            className={`icon-btn navbar__action-btn navbar__watchlist ${watchlistCount > 0 ? 'has-items' : ''}`}
            onClick={() => handleNavClick('My List')}
            aria-label={`My Watchlist, ${watchlistCount} ${watchlistCount === 1 ? 'show' : 'shows'} saved`}
            title={`My Watchlist (${watchlistCount})`}
          >
            <Bookmark size={20} />
            <span className="navbar__watchlist-count" aria-hidden="true">
              {watchlistCount}
            </span>
          </button>

          <div className="navbar__notifications" ref={notifRef}>
            <button
              type="button"
              className="icon-btn navbar__action-btn navbar__bell"
              onClick={() => setNotificationsOpen((prev) => !prev)}
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              aria-controls="navbar-notifications-panel"
              title="Notifications"
            >
              <Bell size={20} />
              <span className="navbar__bell-dot" aria-hidden="true" />
            </button>

            {notificationsOpen && (
              <div
                className="navbar__notif-popover"
                id="navbar-notifications-panel"
                role="region"
                aria-label="Latest notifications"
              >
                <p className="navbar__notif-title">
                  <Sparkles size={14} aria-hidden="true" />
                  What’s New
                </p>
                <button
                  type="button"
                  className="navbar__notif-item"
                  onClick={() => {
                    setNotificationsOpen(false)
                    onNavigate('Home')
                  }}
                >
                  <span className="navbar__notif-badge">New</span>
                  <span>
                    <strong>The Last Horizon</strong> trailer is now streaming in 4K.
                  </span>
                </button>
                <button
                  type="button"
                  className="navbar__notif-item"
                  onClick={() => {
                    setNotificationsOpen(false)
                    onNavigate('Discover')
                  }}
                >
                  <span className="navbar__notif-badge navbar__notif-badge--cyan">Picks</span>
                  <span>Fresh Hidden Gems added to Explore by Genre.</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className="navbar__avatar"
            aria-label="User profile"
            title="Profile"
          >
            <span className="navbar__avatar-inner">K</span>
          </button>

          <button
            type="button"
            className="icon-btn navbar__hamburger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-nav"
        className={`navbar__mobile ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="navbar__mobile-links">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className={`navbar__mobile-link ${activeSection === item ? 'is-active' : ''} ${
                    item === 'Kids' ? 'navbar__mobile-link--kids' : ''
                  }`}
                  onClick={() => handleNavClick(item)}
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  {item === 'Kids' && <Sparkles size={16} aria-hidden="true" />}
                  <span>{item}</span>
                  {item === 'My List' && watchlistCount > 0 && (
                    <span className="navbar__count">{watchlistCount}</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
