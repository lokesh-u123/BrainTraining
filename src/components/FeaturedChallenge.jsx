import './FeaturedChallenge.css'

export default function FeaturedChallenge({ onStart }) {
  return (
    <section
      className="featured section"
      id="featured-challenge"
      aria-labelledby="featured-heading"
    >
      <div className="container">
        <div className="featured__inner">
          {/* Background decoration */}
          <div className="featured__bg-pattern" aria-hidden="true"/>
          <div className="featured__bg-glow featured__bg-glow--left"  aria-hidden="true"/>
          <div className="featured__bg-glow featured__bg-glow--right" aria-hidden="true"/>

          <div className="featured__content">
            <div className="featured__eyebrow">
              <span className="featured__dot" aria-hidden="true"/>
              Today's Challenge
            </div>

            <h2 id="featured-heading" className="featured__title">
              Stroop Test Sprint
            </h2>

            <p className="featured__desc">
              A fast-paced round of Stroop Tests designed to push your cognitive control to the limit. 
              Identify the ink color of color-word mismatches as quickly and accurately as possible.
            </p>

            <div className="featured__meta" role="list" aria-label="Challenge details">
              <div className="featured__meta-item" role="listitem">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/>
                </svg>
                <span>Difficulty</span>
                <span className="badge badge-hard">Hard</span>
              </div>
              <div className="featured__meta-divider" aria-hidden="true"/>
              <div className="featured__meta-item" role="listitem">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
                </svg>
                <span>5 minutes</span>
              </div>
              <div className="featured__meta-divider" aria-hidden="true"/>
              <div className="featured__meta-item" role="listitem">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
                </svg>
                <span>Cognitive Control</span>
              </div>
            </div>

            <button
              className="btn btn-primary btn-lg featured__cta"
              onClick={onStart}
              id="featured-start-challenge"
              aria-label="Start Today's Challenge: Stroop Test Sprint"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="5,3 19,12 5,21"/>
              </svg>
              Start Challenge
            </button>
          </div>

          {/* Visual badge */}
          <div className="featured__badge" aria-hidden="true">
            <div className="featured__badge-ring featured__badge-ring--outer"/>
            <div className="featured__badge-ring featured__badge-ring--inner"/>
            <div className="featured__badge-core">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="chalGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#9f67ff"/>
                    <stop offset="100%" stopColor="#38d9f5"/>
                  </linearGradient>
                </defs>
                <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" fill="url(#chalGrad)"/>
              </svg>
              <span className="featured__badge-label">Daily</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
