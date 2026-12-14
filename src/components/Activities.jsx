import ActivityCard from './ActivityCard'
import './Activities.css'

/* ── Inline SVG Icons ── */
const GridIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
  </svg>
)

const ZapIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/>
  </svg>
)

const TypeIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="4,7 4,4 20,4 20,7"/><line x1="9" y1="20" x2="15" y2="20"/>
    <line x1="12" y1="4" x2="12" y2="20"/>
  </svg>
)

const PuzzleIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/>
    <line x1="7" y1="7" x2="7.01" y2="7"/>
  </svg>
)

const CodeIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="16,18 22,12 16,6"/><polyline points="8,6 2,12 8,18"/>
    <line x1="12" y1="2" x2="12" y2="22" strokeOpacity="0.4"/>
  </svg>
)

const ChessIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 2h6l-1 5h-4L9 2z"/><path d="M8 7h8l1 3H7L8 7z"/>
    <rect x="6" y="10" width="12" height="2" rx="1"/>
    <path d="M5 20l1-8h12l1 8H5z"/><line x1="3" y1="20" x2="21" y2="20"/>
  </svg>
)

const ACTIVITIES = [
  {
    id: 'schulte',
    icon: <GridIcon />,
    name: 'Schulte Table',
    description: 'Improve visual attention, concentration, and mental speed by scanning number grids rapidly.',
    difficulty: 'Medium',
    comingSoon: false,
  },
  {
    id: 'stroop',
    icon: <ZapIcon />,
    name: 'Stroop Test',
    description: 'Challenge your attention and cognitive control by identifying conflicting colors and words.',
    difficulty: 'Hard',
    comingSoon: false,
  },
  {
    id: 'blind-typing',
    icon: <TypeIcon />,
    name: 'Blind Typing',
    description: 'Improve typing accuracy, speed, and keyboard familiarity without looking at the keys.',
    difficulty: 'Easy',
    comingSoon: false,
  },
  {
    id: 'puzzle',
    icon: <PuzzleIcon />,
    name: 'Puzzle Solving',
    description: 'Develop logical thinking and problem-solving skills through engaging, adaptive puzzles.',
    difficulty: 'Medium',
    comingSoon: false,
  },
  {
    id: 'pseudocode',
    icon: <CodeIcon />,
    name: 'Pseudocode Practice',
    description: 'Strengthen programming logic through interactive pseudocode challenges and exercises.',
    difficulty: 'Hard',
    comingSoon: true,
  },
  {
    id: 'chess',
    icon: <ChessIcon />,
    name: 'Chess',
    description: 'Develop strategic thinking, planning, and decision-making skills through classic chess.',
    difficulty: 'Hard',
    comingSoon: true,
  },
]

export default function Activities({ onActivityStart }) {
  return (
    <section className="activities section" id="activities" aria-labelledby="activities-heading">
      <div className="container">
        <div className="activities__header">
          <div className="section-label">Training Modules</div>
          <h2 id="activities-heading" className="activities__title">Choose Your Training</h2>
          <p className="activities__desc text-secondary">
            Six targeted cognitive exercises, each designed to strengthen a different aspect of mental performance.
          </p>
        </div>

        <div className="activities__grid" role="list">
          {ACTIVITIES.map(activity => (
            <ActivityCard
              key={activity.id}
              {...activity}
              onStart={() => onActivityStart(activity)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
