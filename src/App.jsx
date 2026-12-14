
import SchulteTable from './games/SchulteTable'
import StroopTest from './games/StroopTest'
import BlindTyping from './games/BlindTyping'
import PuzzleSolving from './games/PuzzleSolving'
import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DailyOverview from './components/DailyOverview'
import Activities from './components/Activities'
import FeaturedChallenge from './components/FeaturedChallenge'
import Motivation from './components/Motivation'
import Footer from './components/Footer'
import ComingSoonModal from './components/ComingSoonModal'
import './App.css'

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

export default function App() {
  const [modalActivity, setModalActivity] = useState(null)
  const [activeGame, setActiveGame] = useState(null)

  const handleActivityStart = useCallback((activity) => {
    if (
      activity.id === 'schulte' ||
      activity.id === 'stroop' ||
      activity.id === 'blind-typing' ||
      activity.id === 'puzzle'
    ) {
      setActiveGame(activity.id)
    } else {
      setModalActivity(activity)
    }
  }, [])

  const handleCloseModal = useCallback(() => {
    setModalActivity(null)
  }, [])

  const handleStartTraining = useCallback(() => {
    scrollToSection('activities')
  }, [])

  const handleExplore = useCallback(() => {
    scrollToSection('activities')
  }, [])

  const handleFeaturedChallenge = useCallback(() => {
    setActiveGame('stroop')
  }, [])

  // If a game is active, render it full-screen instead of the landing page
  if (activeGame === 'schulte') {
    return (
      <div className="app" id="app-root">
        <SchulteTable onBack={() => setActiveGame(null)} />
      </div>
    )
  }

  if (activeGame === 'stroop') {
    return (
      <div className="app" id="app-root">
        <StroopTest onBack={() => setActiveGame(null)} />
      </div>
    )
  }

  if (activeGame === 'blind-typing') {
    return (
      <div className="app" id="app-root">
        <BlindTyping onBack={() => setActiveGame(null)} />
      </div>
    )
  }

  if (activeGame === 'puzzle') {
    return (
      <div className="app" id="app-root">
        <PuzzleSolving onBack={() => setActiveGame(null)} />
      </div>
    )
  }

  return (
    <div className="app" id="app-root">
      <Navbar />

      <main id="main-content">

        <Hero
          onStartTraining={handleStartTraining}
          onExplore={handleExplore}
        />

        <DailyOverview />

        <Activities onActivityStart={handleActivityStart} />

        <FeaturedChallenge onStart={handleFeaturedChallenge} />

        <Motivation />
      </main>

      <Footer />

      {/* Modal */}
      {modalActivity && (
        <ComingSoonModal
          activity={modalActivity}
          onClose={handleCloseModal}
        />
      )}
    </div>
  )
}
