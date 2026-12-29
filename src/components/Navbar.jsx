import { useEffect, useState } from 'react'
import { Search, Bell, Menu, X, Play } from 'lucide-react'

const NAV_ITEMS = ['Home', 'Discover', 'Series', 'Movies', 'My List']

function Navbar({ activeSection, onNavigate, searchQuery, onSearchChange, watchlistCount }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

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
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a
          className="navbar__brand"
          href="#home"
          aria-label="StreamVibe home"
          onClick={(event) => {
            event.preventDefault()
            handleNavClick('Home')
          }}
        >
          <span className="navbar__logo-mark" aria-hidden="true">
            <span className="navbar__logo-orbit" />
            <Play size={16} fill="currentColor" className="navbar__logo-play" />
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">STREAMVIBE</span>
            <span className="navbar__brand-tagline">Beyond the Screen</span>
          </span>
        </a>

        <nav className={`navbar__nav ${mobileOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className={`navbar__link ${activeSection === item ? 'is-active' : ''}`}
                  onClick={() => handleNavClick(item)}
                  aria-current={activeSection === item ? 'page' : undefined}
                >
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
            className="icon-btn navbar__action-btn navbar__bell"
            aria-label="Notifications"
            title="Notifications"
          >
            <Bell size={20} />
            <span className="navbar__bell-dot" aria-hidden="true" />
          </button>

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
                  className={`navbar__mobile-link ${activeSection === item ? 'is-active' : ''}`}
                  onClick={() => handleNavClick(item)}
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  {item}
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
