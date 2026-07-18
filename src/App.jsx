import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Service from './components/Service'
import Token from './components/Token'
import Daily from './components/Daily'
import Roadmap from './components/Roadmap'
import Community from './components/Community'
import { SmoothScrollProvider } from './context/SmoothScroll'

function App() {
  return (
    <SmoothScrollProvider>
      <Navbar />
      <Hero />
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
