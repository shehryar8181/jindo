import { useCallback, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Service from './components/Service'
import Token from './components/Token'
import Daily from './components/Daily'
import Roadmap from './components/Roadmap'
import Community from './components/Community'
import Preloader from './components/Preloader'
import { SmoothScrollProvider } from './context/SmoothScroll'

function App() {
  const [isReady, setIsReady] = useState(false)
  const [showPreloader, setShowPreloader] = useState(true)

  const handlePreloaderComplete = useCallback(() => {
    setIsReady(true)
    setShowPreloader(false)
  }, [])

  return (
    <SmoothScrollProvider>
      {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      <Navbar />
      <Hero isReady={isReady} />
      <About />
      <Service />
      <Token />
      <Daily />
      <Roadmap />
      <Community />
    </SmoothScrollProvider>
  )
}

export default App
