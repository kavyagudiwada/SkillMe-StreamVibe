import { Play, Instagram, Twitter, Youtube, Facebook, ArrowUpRight } from 'lucide-react'

const FOOTER_LINKS = [
  {
    heading: 'Browse',
    links: ['Home', 'Discover', 'Series', 'Movies', 'My List'],
  },
  {
    heading: 'Company',
    links: ['About StreamVibe', 'Careers', 'Press', 'Creators'],
  },
  {
    heading: 'Support',
    links: ['Help Center', 'Account', 'Plans', 'Contact Us'],
  },
  {
    heading: 'Legal',
    links: ['Terms of Use', 'Privacy Policy', 'Cookie Settings', 'Accessibility'],
  },
]

const SOCIALS = [
  { label: 'Instagram', icon: Instagram, href: 'https://www.instagram.com' },
  { label: 'X (Twitter)', icon: Twitter, href: 'https://x.com' },
  { label: 'YouTube', icon: Youtube, href: 'https://www.youtube.com' },
  { label: 'Facebook', icon: Facebook, href: 'https://www.facebook.com' },
]

function Footer({ onNavigate }) {
  const handleLinkClick = (event, label) => {
    // For in-app sections, navigate smoothly; for others, keep as a placeholder link.
    const inApp = ['Home', 'Discover', 'Series', 'Movies', 'My List']
    if (inApp.includes(label)) {
      event.preventDefault()
      onNavigate(label)
    }
  }

  return (
    <footer className="footer" id="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-mark" aria-hidden="true">
                <Play size={18} fill="currentColor" />
              </span>
              <div>
                <p className="footer__name">STREAMVIBE</p>
                <p className="footer__tagline">Beyond the Screen.</p>
              </div>
            </div>
            <p className="footer__about">
              Stories that pull you closer. Stream original series, cinematic films, and hidden
              gems crafted for people who feel every frame.
            </p>
            <div className="footer__socials" aria-label="Social media">
              {SOCIALS.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  className="footer__social-link"
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  title={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer__links">
            {FOOTER_LINKS.map((group) => (
              <div className="footer__link-group" key={group.heading}>
                <h3 className="footer__heading">{group.heading}</h3>
                <ul className="footer__list">
                  {group.links.map((label) => (
                    <li key={label}>
                      <a
                        className="footer__link"
                        href={`#${label.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={(event) => handleLinkClick(event, label)}
                      >
                        <span>{label}</span>
                        <ArrowUpRight size={13} className="footer__link-arrow" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {new Date().getFullYear()} StreamVibe. Crafted for the SkillMe React Frontend
            Development Internship.
          </p>
          <div className="footer__bottom-right">
            <span className="footer__locale">English (US)</span>
            <span className="footer__divider" aria-hidden="true" />
            <span className="footer__made">Made with React + Vite</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
