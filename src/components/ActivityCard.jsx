import './ActivityCard.css'

const DifficultyDot = ({ level }) => {
  const levels = { Easy: 1, Medium: 2, Hard: 3 }
  const filled = levels[level] || 1
  return (
    <div className="activity-card__difficulty" aria-label={`Difficulty: ${level}`}>
      {[1, 2, 3].map(i => (
        <span
          key={i}
          className={`difficulty-dot ${i <= filled ? 'difficulty-dot--filled' : ''} difficulty-dot--${level.toLowerCase()}`}
          aria-hidden="true"
        />
      ))}
      <span className={`badge badge-${level.toLowerCase()}`}>{level}</span>
    </div>
  )
}

export default function ActivityCard({ id, icon, name, description, difficulty, comingSoon, onStart }) {
  return (
    <article
      className={`activity-card ${comingSoon ? 'activity-card--coming-soon' : ''}`}
      id={`activity-${id}`}
      aria-label={`${name} activity`}
    >
      {comingSoon && (
        <div className="activity-card__coming-banner" aria-label="Coming Soon">
          Coming Soon
        </div>
      )}

      <div className="activity-card__icon-wrap" aria-hidden="true">
        {icon}
      </div>

      <div className="activity-card__content">
        <h3 className="activity-card__name">{name}</h3>
        <p className="activity-card__desc">{description}</p>
      </div>

      <div className="activity-card__footer">
        <DifficultyDot level={difficulty} />
        <button
          className={`btn btn-sm ${comingSoon ? 'btn-ghost activity-card__btn--soon' : 'btn-primary'}`}
          onClick={onStart}
          id={`start-${id}`}
          aria-label={comingSoon ? `${name} - Coming Soon` : `Start ${name}`}
        >
          {comingSoon ? 'Preview' : 'Start →'}
        </button>
      </div>

      {/* Hover glow accent */}
      <div className="activity-card__hover-glow" aria-hidden="true"/>
    </article>
  )
}
