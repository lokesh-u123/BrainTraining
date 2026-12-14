import { useState, useEffect, useRef } from 'react'
import { GAME_DURATION_SECONDS, generateStroopRound } from './stroopData'
import './StroopTest.css'

const BrainIcon = () => (
  <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="stroopNavGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9f67ff" />
        <stop offset="100%" stopColor="#38d9f5" />
      </linearGradient>
    </defs>
    <path d="M16 4C16 4 12 4 10 7C8 10 8 13 8 13C6 13 4 15 4 17C4 19.5 6 21 8 21C8 23 9 25 11 26.5C12.5 27.7 14 28 16 28C18 28 19.5 27.7 21 26.5C23 25 24 23 24 21C26 21 28 19.5 28 17C28 15 26 13 24 13C24 13 24 10 22 7C20 4 16 4 16 4Z" stroke="url(#stroopNavGrad)" strokeWidth="1.8" fill="none" />
    <path d="M16 4V28M10 13C10 13 12 15 14 15M22 13C22 13 20 15 18 15" stroke="url(#stroopNavGrad)" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="16" cy="16" r="2" fill="url(#stroopNavGrad)" opacity="0.8" />
  </svg>
)

const TrophyIcon = () => (
  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="url(#stroopTrophyGrad)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs>
      <linearGradient id="stroopTrophyGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9f67ff" />
        <stop offset="100%" stopColor="#38d9f5" />
      </linearGradient>
    </defs>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
)

export default function StroopTest({ onBack }) {
  const [round, setRound] = useState(() => generateStroopRound())
  const [roundKey, setRoundKey] = useState(0)
  const [score, setScore] = useState(0)
  const [attempts, setAttempts] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_SECONDS)
  const [started, setStarted] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const feedbackTimeoutRef = useRef(null)

  useEffect(() => {
    if (!started || completed) return

    const endTime = Date.now() + GAME_DURATION_SECONDS * 1000
    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000))
      setTimeLeft(remaining)
      if (remaining === 0) {
        setCompleted(true)
        clearInterval(interval)
      }
    }, 100)

    return () => clearInterval(interval)
  }, [started, completed])

  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current)
    }
  }, [])

  const accuracy = attempts > 0 ? Math.round((score / attempts) * 100) : 100

  function triggerFeedback(type) {
    if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current)
    setFeedback(type)
    feedbackTimeoutRef.current = setTimeout(() => setFeedback(null), 260)
  }

  function handleOptionClick(selectedColorId) {
    if (completed) return
    if (!started) setStarted(true)

    const isCorrect = selectedColorId === round.inkColor.id
    setAttempts((prev) => prev + 1)

    if (isCorrect) {
      setScore((prev) => prev + 1)
      setStreak((prev) => {
        const next = prev + 1
        setBestStreak((best) => Math.max(best, next))
        return next
      })
      triggerFeedback('correct')
    } else {
      setStreak(0)
      triggerFeedback('wrong')
    }

    setRound((prevRound) => generateStroopRound(prevRound.inkColor.id))
    setRoundKey((prev) => prev + 1)
  }

  function restartGame() {
    if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current)
    setRound(generateStroopRound())
    setRoundKey((prev) => prev + 1)
    setScore(0)
    setAttempts(0)
    setStreak(0)
    setBestStreak(0)
    setTimeLeft(GAME_DURATION_SECONDS)
    setStarted(false)
    setCompleted(false)
    setFeedback(null)
  }

  return (
    <div className="stroop-page">
      <header className="stroop-nav" role="banner">
        <div className="stroop-nav__inner">
          <button
            className="stroop-nav__back btn btn-ghost"
            onClick={onBack}
            aria-label="Back to Home"
            id="stroop-back-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15,18 9,12 15,6" />
            </svg>
            Back to Home
          </button>

          <div className="stroop-nav__brand" aria-label="BrainTraining">
            <BrainIcon />
            <span className="stroop-nav__brand-text">
              Brain<span className="stroop-nav__brand-accent">Training</span>
            </span>
          </div>
        </div>
      </header>

      <div className="stroop-game">
        <h1 className="stroop-game__title">Stroop Test</h1>
        <p className="stroop-game__instructions">
          Select the <strong>ink color</strong> of the word — ignore what the word says.
        </p>

        <div className="stroop-stats" role="status" aria-live="polite" aria-label="Game stats">
          <div className="stroop-stat">
            <span className="stroop-stat__label">Score</span>
            <strong className="stroop-stat__value">{score}</strong>
          </div>
          <div className="stroop-stat">
            <span className="stroop-stat__label">Time</span>
            <strong className={`stroop-stat__value${timeLeft <= 10 && started && !completed ? ' stroop-stat__value--urgent' : ''}`}>
              {timeLeft}s
            </strong>
          </div>
          <div className="stroop-stat">
            <span className="stroop-stat__label">Accuracy</span>
            <strong className="stroop-stat__value stroop-stat__value--cyan">{accuracy}%</strong>
          </div>
          <div className="stroop-stat">
            <span className="stroop-stat__label">Streak</span>
            <strong className="stroop-stat__value stroop-stat__value--violet">{streak}</strong>
          </div>
        </div>

        {!completed ? (
          <>
            <div
              className={`stroop-prompt${feedback ? ` stroop-prompt--${feedback}` : ''}`}
              aria-live="polite"
            >
              <span className="stroop-prompt__hint">
                {started ? 'Match the ink color' : 'Tap any option below to start the 60s sprint'}
              </span>
              <div
                key={roundKey}
                className="stroop-prompt__word"
                style={{ color: round.inkColor.hex }}
                data-testid="stroop-word"
              >
                {round.word}
              </div>
            </div>

            <div className="stroop-options" role="group" aria-label="Color choices">
              {round.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="stroop-option"
                  onClick={() => handleOptionClick(option.id)}
                  id={`stroop-option-${option.id}`}
                  aria-label={`Select color ${option.label}`}
                >
                  <span
                    className="stroop-option__swatch"
                    style={{ backgroundColor: option.hex, boxShadow: `0 0 14px ${option.hex}66` }}
                    aria-hidden="true"
                  />
                  <span className="stroop-option__label">{option.label}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="stroop-result" role="alert" aria-live="assertive">
            <div className="stroop-result__icon">
              <TrophyIcon />
            </div>
            <h2 className="stroop-result__title">Sprint Complete!</h2>
            <p className="stroop-result__subtitle">
              You completed {attempts} {attempts === 1 ? 'round' : 'rounds'} in {GAME_DURATION_SECONDS} seconds.
            </p>
            <div className="stroop-result__stats">
              <div className="stroop-result__stat">
                <span className="stroop-result__stat-label">Score</span>
                <strong className="stroop-result__stat-value">{score}</strong>
              </div>
              <div className="stroop-result__stat">
                <span className="stroop-result__stat-label">Accuracy</span>
                <strong className="stroop-result__stat-value">{accuracy}%</strong>
              </div>
              <div className="stroop-result__stat">
                <span className="stroop-result__stat-label">Best Streak</span>
                <strong className="stroop-result__stat-value">{bestStreak}</strong>
              </div>
            </div>
          </div>
        )}

        <div className="stroop-actions">
          <button
            type="button"
            className="btn btn-primary stroop-restart"
            onClick={restartGame}
            id="stroop-restart-btn"
            aria-label={completed ? 'Play Again' : 'Restart game'}
          >
            {completed ? 'Play Again' : 'Restart'}
          </button>
        </div>
      </div>
    </div>
  )
}
