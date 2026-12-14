import { useEffect } from 'react'
import './ComingSoonModal.css'

export default function ComingSoonModal({ activity, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  if (!activity) return null

  const isAvailable = !activity.comingSoon

  return (
    <div
      className="modal-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-desc"
    >
      <div className="modal">
        <button
          className="modal__close"
          onClick={onClose}
          aria-label="Close modal"
          id="modal-close-btn"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className="modal__icon-wrap" aria-hidden="true">
          {activity.icon}
        </div>

        <h2 id="modal-title" className="modal__title">{activity.name}</h2>
        <p id="modal-desc" className="modal__desc">{activity.description}</p>

        {isAvailable ? (
          <div className="modal__available">
            <div className="modal__badge modal__badge--available">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <polyline points="20,6 9,17 4,12"/>
              </svg>
              Available Now
            </div>
            <p className="modal__avail-text">
              This activity is ready to play. Full game implementation coming in Phase 2.
            </p>
            <button className="btn btn-primary" onClick={onClose} id="modal-got-it">
              Got it — Let's Build It!
            </button>
          </div>
        ) : (
          <div className="modal__coming">
            <div className="modal__badge modal__badge--soon">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
              </svg>
              Coming Soon
            </div>

            <div className="modal__timeline">
              <div className="modal__timeline-item modal__timeline-item--done">
                <div className="modal__tl-dot"/>
                <span>Homepage & UI design</span>
              </div>
              <div className="modal__timeline-item modal__timeline-item--active">
                <div className="modal__tl-dot"/>
                <span>{activity.name} — in development</span>
              </div>
              <div className="modal__timeline-item">
                <div className="modal__tl-dot"/>
                <span>Progress tracking & streaks</span>
              </div>
              <div className="modal__timeline-item">
                <div className="modal__tl-dot"/>
                <span>All activities complete</span>
              </div>
            </div>

            <button className="btn btn-secondary" onClick={onClose} id="modal-close-soon">
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
