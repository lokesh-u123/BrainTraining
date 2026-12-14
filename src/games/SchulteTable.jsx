import { useState, useEffect } from 'react'
import './SchulteTable.css'

function shuffleNumbers() {
  const numbers = Array.from({ length: 25 }, (_, i) => i + 1)
  for (let i = numbers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[numbers[i], numbers[j]] = [numbers[j], numbers[i]]
  }
  return numbers
}

const BrainIcon = () => (
  <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="schulteNavGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9f67ff"/>
        <stop offset="100%" stopColor="#38d9f5"/>
      </linearGradient>
    </defs>
    <path d="M16 4C16 4 12 4 10 7C8 10 8 13 8 13C6 13 4 15 4 17C4 19.5 6 21 8 21C8 23 9 25 11 26.5C12.5 27.7 14 28 16 28C18 28 19.5 27.7 21 26.5C23 25 24 23 24 21C26 21 28 19.5 28 17C28 15 26 13 24 13C24 13 24 10 22 7C20 4 16 4 16 4Z" stroke="url(#schulteNavGrad)" strokeWidth="1.8" fill="none"/>
    <path d="M16 4V28M10 13C10 13 12 15 14 15M22 13C22 13 20 15 18 15" stroke="url(#schulteNavGrad)" strokeWidth="1.4" strokeLinecap="round"/>
    <circle cx="16" cy="16" r="2" fill="url(#schulteNavGrad)" opacity="0.8"/>
  </svg>
)

export default function SchulteTable({ onBack }) {
  const [numbers, setNumbers] = useState(shuffleNumbers)
  const [nextNumber, setNextNumber] = useState(1)
  const [foundNumbers, setFoundNumbers] = useState([])
  const [mistakes, setMistakes] = useState(0)
  const [time, setTime] = useState(0)
  const [started, setStarted] = useState(false)
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    if (!started || completed) return
    const timer = setInterval(() => {
      setTime(prev => prev + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [started, completed])

  function handleClick(number) {
    if (completed) return
    if (!started) setStarted(true)

    if (number === nextNumber) {
      setFoundNumbers(prev => [...prev, number])
      if (number === 25) {
        setCompleted(true)
      } else {
        setNextNumber(prev => prev + 1)
      }
    } else {
      setMistakes(prev => prev + 1)
    }
  }

  function restartGame() {
    setNumbers(shuffleNumbers())
    setNextNumber(1)
    setFoundNumbers([])
    setMistakes(0)
    setTime(0)
    setStarted(false)
    setCompleted(false)
  }

  return (
    <div className="schulte-page">
      {/* Game header with back navigation */}
      <header className="schulte-nav" role="banner">
        <div className="schulte-nav__inner">
          <button
            className="schulte-nav__back btn btn-ghost"
            onClick={onBack}
            aria-label="Back to Home"
            id="schulte-back-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15,18 9,12 15,6"/>
            </svg>
            Back to Home
          </button>

          <div className="schulte-nav__brand" aria-label="BrainTraining">
            <BrainIcon />
            <span className="schulte-nav__brand-text">
              Brain<span className="schulte-nav__brand-accent">Training</span>
            </span>
          </div>
        </div>
      </header>

      {/* Game container */}
      <div className="schulte-game">
        <h1 className="schulte-game__title">Schulte Table</h1>
        <p className="schulte-game__instructions">Find the numbers in ascending order (1 → 25)</p>

        <div className="schulte-stats" role="status" aria-live="polite" aria-label="Game stats">
          <div className="schulte-stat">
            <span className="schulte-stat__label">Next</span>
            <strong className="schulte-stat__value">{nextNumber}</strong>
          </div>
          <div className="schulte-stat">
            <span className="schulte-stat__label">Time</span>
            <strong className="schulte-stat__value">{time}s</strong>
          </div>
          <div className="schulte-stat">
            <span className="schulte-stat__label">Mistakes</span>
            <strong className="schulte-stat__value schulte-stat__value--mistakes">{mistakes}</strong>
          </div>
        </div>

        {!completed && (
          <div className="schulte-grid" role="grid" aria-label="Number grid">
            {numbers.map(number => (
              <button
                key={number}
                className={`schulte-cell${foundNumbers.includes(number) ? ' schulte-cell--found' : ''}`}
                onClick={() => handleClick(number)}
                disabled={foundNumbers.includes(number)}
                aria-label={`Number ${number}${foundNumbers.includes(number) ? ', found' : ''}`}
                id={`schulte-cell-${number}`}
              >
                {number}
              </button>
            ))}
          </div>
        )}

        {completed && (
          <div className="schulte-result" role="alert" aria-live="assertive">
            <div className="schulte-result__icon" aria-hidden="true">🎉</div>
            <h2 className="schulte-result__title">Congratulations!</h2>
            <div className="schulte-result__stats">
              <div className="schulte-result__stat">
                <span className="schulte-result__stat-label">Time</span>
                <strong className="schulte-result__stat-value">{time}s</strong>
              </div>
              <div className="schulte-result__stat">
                <span className="schulte-result__stat-label">Mistakes</span>
                <strong className="schulte-result__stat-value">{mistakes}</strong>
              </div>
            </div>
          </div>
        )}

        <div className="schulte-actions">
          <button
            className="btn btn-primary schulte-restart"
            onClick={restartGame}
            id="schulte-restart-btn"
            aria-label={completed ? 'Play Again' : 'Restart game'}
          >
            {completed ? 'Play Again' : 'Restart'}
          </button>
        </div>
      </div>
    </div>
  )
}
