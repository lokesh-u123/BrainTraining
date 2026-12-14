import { useState, useEffect, useRef } from 'react'
import { PUZZLE_SESSION_LENGTH, buildPuzzleSession } from './puzzleData'
import './PuzzleSolving.css'

const BrainIcon = () => (
  <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="puzzleNavGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9f67ff" />
        <stop offset="100%" stopColor="#38d9f5" />
      </linearGradient>
    </defs>
    <path d="M16 4C16 4 12 4 10 7C8 10 8 13 8 13C6 13 4 15 4 17C4 19.5 6 21 8 21C8 23 9 25 11 26.5C12.5 27.7 14 28 16 28C18 28 19.5 27.7 21 26.5C23 25 24 23 24 21C26 21 28 19.5 28 17C28 15 26 13 24 13C24 13 24 10 22 7C20 4 16 4 16 4Z" stroke="url(#puzzleNavGrad)" strokeWidth="1.8" fill="none" />
    <path d="M16 4V28M10 13C10 13 12 15 14 15M22 13C22 13 20 15 18 15" stroke="url(#puzzleNavGrad)" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="16" cy="16" r="2" fill="url(#puzzleNavGrad)" opacity="0.8" />
  </svg>
)

const TrophyIcon = () => (
  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="url(#puzzleTrophyGrad)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs>
      <linearGradient id="puzzleTrophyGrad" x1="0" y1="0" x2="1" y2="1">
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

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export default function PuzzleSolving({ onBack }) {
  const [session, setSession] = useState(() => buildPuzzleSession())
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [hintShown, setHintShown] = useState(false)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [started, setStarted] = useState(false)
  const [completed, setCompleted] = useState(false)

  const startTimeRef = useRef(null)

  useEffect(() => {
    if (!started || completed) return

    const startedAt = startTimeRef.current || Date.now()
    startTimeRef.current = startedAt

    const interval = setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startedAt) / 1000))
    }, 250)

    return () => clearInterval(interval)
  }, [started, completed])

  const currentPuzzle = session[index]
  const answeredCount = index + (selectedOption !== null ? 1 : 0)
  const accuracy = answeredCount > 0 ? Math.round((score / answeredCount) * 100) : 100

  function ensureStarted() {
    if (!started) {
      startTimeRef.current = Date.now()
      setStarted(true)
    }
  }

  function handleOptionClick(option) {
    if (completed || selectedOption !== null) return
    ensureStarted()
    setSelectedOption(option)
    if (option === currentPuzzle.answer) {
      setScore((prev) => prev + 1)
    }
  }

  function handleRevealHint() {
    if (hintShown || selectedOption !== null) return
    ensureStarted()
    setHintShown(true)
    setHintsUsed((prev) => prev + 1)
  }

  function handleNext() {
    if (index + 1 >= session.length) {
      if (startTimeRef.current) {
        setElapsedSeconds(Math.floor((Date.now() - startTimeRef.current) / 1000))
      }
      setCompleted(true)
      return
    }
    setIndex((prev) => prev + 1)
    setSelectedOption(null)
    setHintShown(false)
  }

  function restartGame() {
    startTimeRef.current = null
    setSession(buildPuzzleSession())
    setIndex(0)
    setScore(0)
    setSelectedOption(null)
    setHintShown(false)
    setHintsUsed(0)
    setElapsedSeconds(0)
    setStarted(false)
    setCompleted(false)
  }

  return (
    <div className="puzzle-page">
      <header className="puzzle-nav" role="banner">
        <div className="puzzle-nav__inner">
          <button
            className="puzzle-nav__back btn btn-ghost"
            onClick={onBack}
            aria-label="Back to Home"
            id="puzzle-back-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15,18 9,12 15,6" />
            </svg>
            Back to Home
          </button>

          <div className="puzzle-nav__brand" aria-label="BrainTraining">
            <BrainIcon />
            <span className="puzzle-nav__brand-text">
              Brain<span className="puzzle-nav__brand-accent">Training</span>
            </span>
          </div>
        </div>
      </header>

      <div className="puzzle-game">
        <h1 className="puzzle-game__title">Puzzle Solving</h1>
        <p className="puzzle-game__instructions">
          Solve {PUZZLE_SESSION_LENGTH} logic puzzles — spot patterns, complete analogies, and find the odd one out.
        </p>

        <div className="puzzle-stats" role="status" aria-live="polite" aria-label="Puzzle stats">
          <div className="puzzle-stat">
            <span className="puzzle-stat__label">Puzzle</span>
            <strong className="puzzle-stat__value">{index + 1} / {session.length}</strong>
          </div>
          <div className="puzzle-stat">
            <span className="puzzle-stat__label">Score</span>
            <strong className="puzzle-stat__value puzzle-stat__value--violet">{score}</strong>
          </div>
          <div className="puzzle-stat">
            <span className="puzzle-stat__label">Time</span>
            <strong className="puzzle-stat__value puzzle-stat__value--cyan">{formatTime(elapsedSeconds)}</strong>
          </div>
          <div className="puzzle-stat">
            <span className="puzzle-stat__label">Hints</span>
            <strong className="puzzle-stat__value">{hintsUsed}</strong>
          </div>
        </div>

        {!completed ? (
          <div className="puzzle-card">
            <div className="puzzle-card__top">
              <span className="puzzle-category">{currentPuzzle.category}</span>
              <button
                type="button"
                className="puzzle-hint-btn"
                onClick={handleRevealHint}
                disabled={hintShown || selectedOption !== null}
                id="puzzle-hint-btn"
              >
                {hintShown ? 'Hint Shown' : 'Show Hint'}
              </button>
            </div>

            <h2 className="puzzle-question">{currentPuzzle.question}</h2>

            {hintShown && (
              <div className="puzzle-hint" role="note">
                <strong>Hint:</strong> {currentPuzzle.hint}
              </div>
            )}

            <div className="puzzle-options" role="group" aria-label="Answer options">
              {currentPuzzle.options.map((option) => {
                const isSelected = selectedOption === option
                const isAnswer = option === currentPuzzle.answer
                let stateClass = ''
                if (selectedOption !== null) {
                  if (isAnswer) stateClass = ' puzzle-option--correct'
                  else if (isSelected) stateClass = ' puzzle-option--wrong'
                  else stateClass = ' puzzle-option--dim'
                }

                return (
                  <button
                    key={option}
                    type="button"
                    className={`puzzle-option${stateClass}`}
                    onClick={() => handleOptionClick(option)}
                    disabled={selectedOption !== null}
                    id={`puzzle-option-${option.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {option}
                  </button>
                )
              })}
            </div>

            {selectedOption !== null && (
              <div
                className={`puzzle-feedback ${
                  selectedOption === currentPuzzle.answer
                    ? 'puzzle-feedback--correct'
                    : 'puzzle-feedback--wrong'
                }`}
                role="status"
              >
                <div className="puzzle-feedback__text">
                  <strong>
                    {selectedOption === currentPuzzle.answer ? 'Correct! ' : `Not quite — answer is ${currentPuzzle.answer}. `}
                  </strong>
                  {currentPuzzle.explanation}
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={handleNext}
                  id="puzzle-next-btn"
                >
                  {index + 1 >= session.length ? 'View Results →' : 'Next Puzzle →'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="puzzle-result" role="alert" aria-live="assertive">
            <div className="puzzle-result__icon">
              <TrophyIcon />
            </div>
            <h2 className="puzzle-result__title">Puzzles Complete!</h2>
            <p className="puzzle-result__subtitle">
              You solved {score} out of {session.length} logic challenges.
            </p>
            <div className="puzzle-result__stats">
              <div className="puzzle-result__stat">
                <span className="puzzle-result__stat-label">Score</span>
                <strong className="puzzle-result__stat-value">{score} / {session.length}</strong>
              </div>
              <div className="puzzle-result__stat">
                <span className="puzzle-result__stat-label">Accuracy</span>
                <strong className="puzzle-result__stat-value">{accuracy}%</strong>
              </div>
              <div className="puzzle-result__stat">
                <span className="puzzle-result__stat-label">Time</span>
                <strong className="puzzle-result__stat-value">{formatTime(elapsedSeconds)}</strong>
              </div>
            </div>
          </div>
        )}

        <div className="puzzle-actions">
          <button
            type="button"
            className="btn btn-primary puzzle-restart"
            onClick={restartGame}
            id="puzzle-restart-btn"
            aria-label={completed ? 'Play Again' : 'Restart game'}
          >
            {completed ? 'Play Again' : 'Restart'}
          </button>
        </div>
      </div>
    </div>
  )
}
