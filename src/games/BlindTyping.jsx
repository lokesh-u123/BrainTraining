import { useState, useEffect, useRef } from 'react'
import { TYPING_DURATION_SECONDS, pickRandomWord } from './wordList'
import './BlindTyping.css'

const BrainIcon = () => (
  <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="typingNavGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9f67ff" />
        <stop offset="100%" stopColor="#38d9f5" />
      </linearGradient>
    </defs>
    <path d="M16 4C16 4 12 4 10 7C8 10 8 13 8 13C6 13 4 15 4 17C4 19.5 6 21 8 21C8 23 9 25 11 26.5C12.5 27.7 14 28 16 28C18 28 19.5 27.7 21 26.5C23 25 24 23 24 21C26 21 28 19.5 28 17C28 15 26 13 24 13C24 13 24 10 22 7C20 4 16 4 16 4Z" stroke="url(#typingNavGrad)" strokeWidth="1.8" fill="none" />
    <path d="M16 4V28M10 13C10 13 12 15 14 15M22 13C22 13 20 15 18 15" stroke="url(#typingNavGrad)" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="16" cy="16" r="2" fill="url(#typingNavGrad)" opacity="0.8" />
  </svg>
)

const TrophyIcon = () => (
  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="url(#typingTrophyGrad)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs>
      <linearGradient id="typingTrophyGrad" x1="0" y1="0" x2="1" y2="1">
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

function createInitialWords() {
  const first = pickRandomWord()
  const second = pickRandomWord([first])
  return { current: first, next: second }
}

export default function BlindTyping({ onBack }) {
  const [words, setWords] = useState(createInitialWords)
  const [typed, setTyped] = useState('')
  const [wordsCompleted, setWordsCompleted] = useState(0)
  const [correctKeystrokes, setCorrectKeystrokes] = useState(0)
  const [totalKeystrokes, setTotalKeystrokes] = useState(0)
  const [timeLeft, setTimeLeft] = useState(TYPING_DURATION_SECONDS)
  const [elapsedMs, setElapsedMs] = useState(0)
  const [started, setStarted] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [blindMode, setBlindMode] = useState(true)
  const [flash, setFlash] = useState(null)

  const inputRef = useRef(null)
  const startTimeRef = useRef(null)
  const flashTimeoutRef = useRef(null)

  useEffect(() => {
    if (!completed && inputRef.current) {
      inputRef.current.focus()
    }
  }, [completed])

  useEffect(() => {
    if (!started || completed) return

    const startedAt = startTimeRef.current || Date.now()
    startTimeRef.current = startedAt
    const endAt = startedAt + TYPING_DURATION_SECONDS * 1000

    const interval = setInterval(() => {
      const now = Date.now()
      const nextElapsed = Math.min(TYPING_DURATION_SECONDS * 1000, now - startedAt)
      const remaining = Math.max(0, Math.ceil((endAt - now) / 1000))
      setElapsedMs(nextElapsed)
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
      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current)
    }
  }, [])

  const accuracy =
    totalKeystrokes > 0 ? Math.round((correctKeystrokes / totalKeystrokes) * 100) : 100

  const elapsedMinutes = Math.max(elapsedMs / 60000, 1 / 60)
  const wpm = started ? Math.round(correctKeystrokes / 5 / elapsedMinutes) : 0

  function triggerFlash(type) {
    if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current)
    setFlash(type)
    flashTimeoutRef.current = setTimeout(() => setFlash(null), 220)
  }

  function handleInputChange(e) {
    if (completed) return

    const raw = e.target.value.toLowerCase()
    const nextValue = raw.replace(/\s+/g, '')

    if (!started && nextValue.length > 0) {
      startTimeRef.current = Date.now()
      setStarted(true)
    }

    if (nextValue.length > typed.length) {
      const addedPart = nextValue.slice(typed.length)
      let addedCorrect = 0
      for (let i = 0; i < addedPart.length; i++) {
        const targetIndex = typed.length + i
        if (targetIndex < words.current.length && addedPart[i] === words.current[targetIndex]) {
          addedCorrect += 1
        }
      }
      setTotalKeystrokes((prev) => prev + addedPart.length)
      setCorrectKeystrokes((prev) => prev + addedCorrect)

      if (addedCorrect < addedPart.length) {
        triggerFlash('wrong')
      }
    }

    if (nextValue === words.current) {
      setWordsCompleted((prev) => prev + 1)
      setTyped('')
      setWords((prev) => ({
        current: prev.next,
        next: pickRandomWord([prev.current, prev.next]),
      }))
      triggerFlash('correct')
      return
    }

    setTyped(nextValue.slice(0, words.current.length + 4))
  }

  function restartGame() {
    if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current)
    startTimeRef.current = null
    setWords(createInitialWords())
    setTyped('')
    setWordsCompleted(0)
    setCorrectKeystrokes(0)
    setTotalKeystrokes(0)
    setTimeLeft(TYPING_DURATION_SECONDS)
    setElapsedMs(0)
    setStarted(false)
    setCompleted(false)
    setFlash(null)
    setTimeout(() => inputRef.current?.focus(), 0)
  }

  return (
    <div className="typing-page">
      <header className="typing-nav" role="banner">
        <div className="typing-nav__inner">
          <button
            className="typing-nav__back btn btn-ghost"
            onClick={onBack}
            aria-label="Back to Home"
            id="typing-back-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15,18 9,12 15,6" />
            </svg>
            Back to Home
          </button>

          <div className="typing-nav__brand" aria-label="BrainTraining">
            <BrainIcon />
            <span className="typing-nav__brand-text">
              Brain<span className="typing-nav__brand-accent">Training</span>
            </span>
          </div>
        </div>
      </header>

      <div className="typing-game">
        <h1 className="typing-game__title">Blind Typing</h1>
        <p className="typing-game__instructions">
          Keep your eyes on the screen and type each word accurately — no peeking at the keyboard.
        </p>

        <div className="typing-stats" role="status" aria-live="polite" aria-label="Typing stats">
          <div className="typing-stat">
            <span className="typing-stat__label">WPM</span>
            <strong className="typing-stat__value typing-stat__value--violet">{wpm}</strong>
          </div>
          <div className="typing-stat">
            <span className="typing-stat__label">Time</span>
            <strong className={`typing-stat__value${timeLeft <= 10 && started && !completed ? ' typing-stat__value--urgent' : ''}`}>
              {timeLeft}s
            </strong>
          </div>
          <div className="typing-stat">
            <span className="typing-stat__label">Accuracy</span>
            <strong className="typing-stat__value typing-stat__value--cyan">{accuracy}%</strong>
          </div>
          <div className="typing-stat">
            <span className="typing-stat__label">Words</span>
            <strong className="typing-stat__value">{wordsCompleted}</strong>
          </div>
        </div>

        {!completed ? (
          <>
            <div
              className={`typing-stage${flash ? ` typing-stage--${flash}` : ''}`}
              onClick={() => inputRef.current?.focus()}
            >
              <div className="typing-stage__top">
                <span className="typing-stage__status">
                  {started ? 'Keep typing...' : 'Start typing below to begin the 60s sprint'}
                </span>
                <button
                  type="button"
                  className={`typing-mode-toggle${blindMode ? ' typing-mode-toggle--active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setBlindMode((prev) => !prev)
                    inputRef.current?.focus()
                  }}
                  aria-pressed={blindMode}
                  id="typing-blind-toggle"
                >
                  {blindMode ? 'Blind Input: ON' : 'Blind Input: OFF'}
                </button>
              </div>

              <div className="typing-word" aria-label={`Target word: ${words.current}`}>
                {words.current.split('').map((char, index) => {
                  let charClass = 'typing-char'
                  if (index < typed.length) {
                    charClass += typed[index] === char ? ' typing-char--correct' : ' typing-char--wrong'
                  } else if (index === typed.length) {
                    charClass += ' typing-char--active'
                  }
                  return (
                    <span key={index} className={charClass}>
                      {char}
                    </span>
                  )
                })}
              </div>

              <div className="typing-next">
                Next: <span>{words.next}</span>
              </div>

              <div className="typing-input-wrap">
                <input
                  ref={inputRef}
                  type={blindMode ? 'password' : 'text'}
                  className="typing-input"
                  value={typed}
                  onChange={handleInputChange}
                  placeholder={started ? 'Type current word...' : 'Type here to start...'}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-label="Type the displayed word"
                  id="typing-input"
                />
              </div>
            </div>
          </>
        ) : (
          <div className="typing-result" role="alert" aria-live="assertive">
            <div className="typing-result__icon">
              <TrophyIcon />
            </div>
            <h2 className="typing-result__title">Sprint Complete!</h2>
            <p className="typing-result__subtitle">
              You typed {totalKeystrokes} {totalKeystrokes === 1 ? 'keystroke' : 'keystrokes'} in {TYPING_DURATION_SECONDS} seconds.
            </p>
            <div className="typing-result__stats">
              <div className="typing-result__stat">
                <span className="typing-result__stat-label">WPM</span>
                <strong className="typing-result__stat-value">{wpm}</strong>
              </div>
              <div className="typing-result__stat">
                <span className="typing-result__stat-label">Accuracy</span>
                <strong className="typing-result__stat-value">{accuracy}%</strong>
              </div>
              <div className="typing-result__stat">
                <span className="typing-result__stat-label">Words</span>
                <strong className="typing-result__stat-value">{wordsCompleted}</strong>
              </div>
            </div>
          </div>
        )}

        <div className="typing-actions">
          <button
            type="button"
            className="btn btn-primary typing-restart"
            onClick={restartGame}
            id="typing-restart-btn"
            aria-label={completed ? 'Play Again' : 'Restart game'}
          >
            {completed ? 'Play Again' : 'Restart'}
          </button>
        </div>
      </div>
    </div>
  )
}
