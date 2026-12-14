import { useState, useEffect } from 'react'
import './Navbar.css'

const BrainIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="brainGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9f67ff"/>
        <stop offset="100%" stopColor="#38d9f5"/>
      </linearGradient>
    </defs>
    <path d="M16 4C16 4 12 4 10 7C8 10 8 13 8 13C6 13 4 15 4 17C4 19.5 6 21 8 21C8 23 9 25 11 26.5C12.5 27.7 14 28 16 28C18 28 19.5 27.7 21 26.5C23 25 24 23 24 21C26 21 28 19.5 28 17C28 15 26 13 24 13C24 13 24 10 22 7C20 4 16 4 16 4Z" stroke="url(#brainGrad)" strokeWidth="1.8" fill="none"/>
    <path d="M16 4V28M10 13C10 13 12 15 14 15M22 13C22 13 20 15 18 15M8 21C8 21 10 20 12 21M24 21C24 21 22 20 20 21" stroke="url(#brainGrad)" strokeWidth="1.4" strokeLinecap="round"/>
    <circle cx="16" cy="16" r="2.5" fill="url(#brainGrad)" opacity="0.8"/>
  </svg>
)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => { if (window.innerWidth > 768) setMobileOpen(false) }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      const offset = 80
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
    setMobileOpen(false)
  }

  const navLinks = [
    { label: 'Home',     id: 'hero' },
    { label: 'Training', id: 'activities' },
    { label: 'Progress', id: 'daily-overview' },
    { label: 'About',    id: 'motivation' },
  ]

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <div className="navbar__inner">
          {/* Logo */}
          <button className="navbar__logo" onClick={() => scrollToSection('hero')} aria-label="Go to homepage">
            <BrainIcon />
            <span className="navbar__logo-text">Brain<span className="navbar__logo-accent">Training</span></span>
          </button>

          {/* Desktop Nav */}
          <ul className="navbar__links" role="list">
            {navLinks.map(link => (
              <li key={link.id}>
                <button
                  className="navbar__link"
                  onClick={() => scrollToSection(link.id)}
                  aria-label={`Navigate to ${link.label}`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <button
            className="btn btn-primary navbar__cta"
            onClick={() => scrollToSection('activities')}
            id="navbar-start-training"
            aria-label="Start Training"
          >
            Start Training
          </button>

          {/* Hamburger */}
          <button
            className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setMobileOpen(prev => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <span className="navbar__bar" />
            <span className="navbar__bar" />
            <span className="navbar__bar" />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="navbar__overlay"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`navbar__mobile ${mobileOpen ? 'navbar__mobile--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        <div className="navbar__mobile-header">
          <BrainIcon />
          <span className="navbar__logo-text">Brain<span className="navbar__logo-accent">Training</span></span>
        </div>
        <ul className="navbar__mobile-links" role="list">
          {navLinks.map(link => (
            <li key={link.id}>
              <button
                className="navbar__mobile-link"
                onClick={() => scrollToSection(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
        <button
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => scrollToSection('activities')}
          id="mobile-start-training"
        >
          Start Training
        </button>
      </div>
    </>
  )
}
