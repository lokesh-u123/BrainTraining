import './Footer.css'

const BrainIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="footBrainGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9f67ff"/>
        <stop offset="100%" stopColor="#38d9f5"/>
      </linearGradient>
    </defs>
    <path d="M16 4C16 4 12 4 10 7C8 10 8 13 8 13C6 13 4 15 4 17C4 19.5 6 21 8 21C8 23 9 25 11 26.5C12.5 27.7 14 28 16 28C18 28 19.5 27.7 21 26.5C23 25 24 23 24 21C26 21 28 19.5 28 17C28 15 26 13 24 13C24 13 24 10 22 7C20 4 16 4 16 4Z" stroke="url(#footBrainGrad)" strokeWidth="1.8" fill="none"/>
    <path d="M16 4V28M10 13C10 13 12 15 14 15M22 13C22 13 20 15 18 15" stroke="url(#footBrainGrad)" strokeWidth="1.4" strokeLinecap="round"/>
    <circle cx="16" cy="16" r="2" fill="url(#footBrainGrad)" opacity="0.8"/>
  </svg>
)

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__inner">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <BrainIcon />
              <span className="footer__logo-text">Brain<span className="footer__logo-accent">Training</span></span>
            </div>
            <p className="footer__tagline">
              A premium cognitive training platform to sharpen your mind, boost your focus, and unlock your mental potential.
            </p>
          </div>

          {/* Nav links */}
          <nav className="footer__nav" aria-label="Footer navigation">
            <div className="footer__nav-group">
              <div className="footer__nav-title">Platform</div>
              <ul role="list">
                {[
                  { label: 'Home',      id: 'hero' },
                  { label: 'Training',  id: 'activities' },
                  { label: 'Progress',  id: 'daily-overview' },
                  { label: 'About',     id: 'motivation' },
                ].map(item => (
                  <li key={item.id}>
                    <button className="footer__link" onClick={() => scrollToSection(item.id)}>
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__nav-group">
              <div className="footer__nav-title">Activities</div>
              <ul role="list">
                {['Schulte Table', 'Stroop Test', 'Blind Typing', 'Puzzle Solving', 'Pseudocode', 'Chess'].map(act => (
                  <li key={act}>
                    <button className="footer__link" onClick={() => scrollToSection('activities')}>
                      {act}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} BrainTraining. Built with intention for curious minds.
          </p>
          <p className="footer__note">
            Phase 1 — Homepage preview. Training activities coming soon.
          </p>
        </div>
      </div>
    </footer>
  )
}
