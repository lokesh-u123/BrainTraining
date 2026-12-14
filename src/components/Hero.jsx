import './Hero.css'

const NeuralBrainSVG = () => (
  <svg
    className="hero__visual-svg"
    viewBox="0 0 500 500"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="hg1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9f67ff" stopOpacity="0.9"/>
        <stop offset="100%" stopColor="#38d9f5" stopOpacity="0.9"/>
      </linearGradient>
      <linearGradient id="hg2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38d9f5" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="#9f67ff" stopOpacity="0.6"/>
      </linearGradient>
      <radialGradient id="centerGlow">
        <stop offset="0%" stopColor="#9f67ff" stopOpacity="0.4"/>
        <stop offset="100%" stopColor="#9f67ff" stopOpacity="0"/>
      </radialGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    {/* Outer ring */}
    <circle cx="250" cy="250" r="200" fill="none" stroke="url(#hg1)" strokeWidth="1" strokeDasharray="8 6" opacity="0.4"
      style={{ animation: 'spin-slow 30s linear infinite' }}/>
    <circle cx="250" cy="250" r="160" fill="none" stroke="url(#hg2)" strokeWidth="0.8" strokeDasharray="4 8" opacity="0.3"
      style={{ animation: 'spin-slow 20s linear infinite reverse' }}/>

    {/* Center glow */}
    <circle cx="250" cy="250" r="80" fill="url(#centerGlow)"/>

    {/* Brain outline */}
    <path
      d="M250 140 C220 140 195 155 185 175 C175 165 158 165 148 178 C135 192 138 212 150 222 C140 230 135 245 140 260 C145 275 160 285 175 283 C178 298 190 310 206 315 C216 318 226 316 234 310 L234 340 L266 340 L266 310 C274 316 284 318 294 315 C310 310 322 298 325 283 C340 285 355 275 360 260 C365 245 360 230 350 222 C362 212 365 192 352 178 C342 165 325 165 315 175 C305 155 280 140 250 140Z"
      fill="none"
      stroke="url(#hg1)"
      strokeWidth="2.5"
      filter="url(#glow)"
      style={{ animation: 'pathDraw 3s ease forwards', strokeDasharray: 1000, strokeDashoffset: 1000 }}
    />

    {/* Neural connection lines */}
    {[
      [250, 160, 200, 200], [250, 160, 300, 200],
      [200, 200, 180, 250], [300, 200, 320, 250],
      [180, 250, 200, 300], [320, 250, 300, 300],
      [200, 300, 250, 320], [300, 300, 250, 320],
      [200, 200, 250, 240], [300, 200, 250, 240],
      [180, 250, 250, 240], [320, 250, 250, 240],
    ].map(([x1, y1, x2, y2], i) => (
      <line
        key={i}
        x1={x1} y1={y1} x2={x2} y2={y2}
        stroke="url(#hg2)"
        strokeWidth="1.2"
        opacity="0.5"
        style={{ animation: `fadeIn 0.3s ${0.5 + i * 0.1}s ease forwards`, opacity: 0 }}
      />
    ))}

    {/* Neural nodes */}
    {[
      [250, 160, 6, 0], [200, 200, 5, 0.1], [300, 200, 5, 0.2],
      [180, 250, 5, 0.3], [250, 240, 8, 0.4], [320, 250, 5, 0.5],
      [200, 300, 5, 0.6], [300, 300, 5, 0.7], [250, 320, 6, 0.8],
    ].map(([cx, cy, r, delay], i) => (
      <circle
        key={i}
        cx={cx} cy={cy} r={r}
        fill="url(#hg1)"
        filter="url(#glow)"
        style={{
          animation: `neuralPulse 2.5s ${delay}s ease-in-out infinite, fadeIn 0.4s ${0.5 + delay}s ease forwards`,
          opacity: 0
        }}
      />
    ))}

    {/* Orbiting dot */}
    <g style={{ animation: 'orbit 6s linear infinite', transformOrigin: '250px 250px' }}>
      <circle cx="250" cy="190" r="4" fill="#38d9f5" filter="url(#glow)" opacity="0.9"/>
    </g>
    <g style={{ animation: 'orbit 9s 3s linear infinite reverse', transformOrigin: '250px 250px' }}>
      <circle cx="250" cy="310" r="3" fill="#9f67ff" filter="url(#glow)" opacity="0.7"/>
    </g>
  </svg>
)

export default function Hero({ onStartTraining, onExplore }) {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-heading">
      {/* Background effects */}
      <div className="hero__bg-blob hero__bg-blob--1" aria-hidden="true"/>
      <div className="hero__bg-blob hero__bg-blob--2" aria-hidden="true"/>
      <div className="hero__bg-grid" aria-hidden="true"/>

      <div className="container">
        <div className="hero__inner">
          {/* Text Content */}
          <div className="hero__content">
            <div className="section-label" style={{ animationDelay: '0.1s' }}>
              <span className="hero__label-dot"/>
              Cognitive Performance Platform
            </div>

            <h1 id="hero-heading" className="hero__heading">
              Train Your Brain.<br/>
              <span className="text-gradient">Unlock Your Potential.</span>
            </h1>

            <p className="hero__subtext">
              Sharpen your focus, challenge your thinking, and build a stronger mind through 
              daily brain-training exercises — scientifically designed to boost cognitive performance.
            </p>

            <div className="hero__actions">
              <button
                className="btn btn-primary btn-lg"
                onClick={onStartTraining}
                id="hero-start-training"
                aria-label="Start Training"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8z"/>
                  <path d="M6.5 5.5l4 2.5-4 2.5V5.5z"/>
                </svg>
                Start Training
              </button>
              <button
                className="btn btn-secondary btn-lg"
                onClick={onExplore}
                id="hero-explore-activities"
                aria-label="Explore Activities"
              >
                Explore Activities
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M1 8a.5.5 0 01.5-.5h11.793l-3.147-3.146a.5.5 0 01.708-.708l4 4a.5.5 0 010 .708l-4 4a.5.5 0 01-.708-.708L13.293 8.5H1.5A.5.5 0 011 8z"/>
                </svg>
              </button>
            </div>

            {/* Stats row */}
            <div className="hero__stats" aria-label="Platform statistics">
              {[
                { value: '6+',    label: 'Activities' },
                { value: 'Daily', label: 'Challenges' },
                { value: '100%',  label: 'Free to Start' },
              ].map(stat => (
                <div key={stat.label} className="hero__stat">
                  <span className="hero__stat-value">{stat.value}</span>
                  <span className="hero__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="hero__visual" aria-hidden="true">
            <div className="hero__visual-wrapper">
              <NeuralBrainSVG />
              <div className="hero__visual-glow"/>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
