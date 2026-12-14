import './DailyOverview.css'

const StatCard = ({ icon, label, value, subtext, color, id }) => (
  <div className={`daily-card daily-card--${color}`} id={id} role="article" aria-label={label}>
    <div className="daily-card__icon-wrap" aria-hidden="true">
      {icon}
    </div>
    <div className="daily-card__body">
      <div className="daily-card__label">{label}</div>
      <div className="daily-card__value">{value}</div>
      {subtext && <div className="daily-card__subtext">{subtext}</div>}
    </div>
    <div className="daily-card__bg-accent" aria-hidden="true"/>
  </div>
)

const FlameIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2C9.5 5 8 8 8 10C8 12.5 10 14 10 14C10 14 9 13 9 11C10.5 11 12 9 12 9C12 9 13.5 11 15 11C15 13 14 14 14 14C14 14 16 12.5 16 10C16 8 14.5 5 12 2Z" fill="currentColor" opacity="0.8"/>
    <path d="M12 22C9 22 7 20 7 17C7 14.5 9 12 9 12C9 14 10.5 14.5 10.5 14.5C10.5 14.5 10 13.5 10 12.5C10 12.5 11 13.5 12 13.5C13 13.5 14 12.5 14 12.5C14 13.5 13.5 14.5 13.5 14.5C13.5 14.5 15 14 15 12C15 12 17 14.5 17 17C17 20 15 22 12 22Z" fill="currentColor"/>
  </svg>
)

const BoltIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M13 2L4.5 13.5H11.5L11 22L19.5 10.5H12.5L13 2Z" fill="currentColor"/>
  </svg>
)

const CheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default function DailyOverview() {
  const cards = [
    {
      id:    'stat-daily-challenge',
      icon:  <BoltIcon />,
      label: 'Daily Challenge',
      value: 'Active',
      subtext: 'Stroop Test · Medium · 5 min',
      color: 'violet',
    },
    {
      id:    'stat-streak',
      icon:  <FlameIcon />,
      label: 'Training Streak',
      value: '— day streak',
      subtext: 'Sample data — start training to track',
      color: 'amber',
    },
    {
      id:    'stat-completed',
      icon:  <CheckIcon />,
      label: 'Activities Completed',
      value: '0 today',
      subtext: 'Sample data — complete your first activity',
      color: 'emerald',
    },
  ]

  return (
    <section className="daily-overview section" id="daily-overview" aria-labelledby="daily-heading">
      <div className="container">
        <div className="daily-overview__header">
          <div className="section-label">Daily Progress</div>
          <h2 id="daily-heading" className="daily-overview__title">Your Daily Brain Workout</h2>
          <p className="daily-overview__desc text-secondary">
            Track your training progress and maintain your cognitive momentum.
            <span className="daily-overview__sample-note"> (Showing sample data)</span>
          </p>
        </div>

        <div className="daily-overview__grid" role="list">
          {cards.map(card => (
            <StatCard key={card.id} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}
