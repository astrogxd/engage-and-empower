import { useState } from 'react'

// ========== IMPORT ALL COMPONENTS ==========
// TODO: Create these component files in src/components/ folder
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import Team from './components/Team'
import Events from './components/Events'
import Blog from './components/Blog'
import Contact from './components/Contact'
import Footer from './components/Footer'

import './index.css'

function App() {
  // State to track current section for navigation highlighting
  const [currentSection, setCurrentSection] = useState('home')

  // Render different sections based on navigation
  const renderSection = () => {
    switch(currentSection) {
      case 'about': return <About />
      case 'services': return <Services />
      case 'how-it-works': return <HowItWorks />
      case 'team': return <Team />
      case 'events': return <Events />
      case 'blog': return <Blog />
      case 'contact': return <Contact />
      default: return (
        // Default view shows all sections in order
        <>
          <Hero />
          <About />
          <Services />
          <HowItWorks />
          <Team />
          <Events />
          <Blog />
          <Contact />
        </>
      )
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation bar - stays fixed at top */}
      <Navbar currentSection={currentSection} setCurrentSection={setCurrentSection} />
      
      {/* Main content area */}
      <main>
        {renderSection()}
      </main>
      
      {/* Footer - appears at bottom */}
      <Footer />
    </div>
  )
}

export default App