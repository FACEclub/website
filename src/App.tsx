import React, { useEffect, useState } from 'react'
import Lenis from '@studio-freight/lenis'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Events from './components/Events'
import Members from './components/Members'
import Footer from './components/Footer'
import Plasma from './Backgrounds/Plasma/Plasma'

const App: React.FC = () => {
  const [scrollBlur, setScrollBlur] = useState(0)

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => 1 - Math.pow(1 - t, 3), // cubic-bezier(0.215, 0.61, 0.355, 1) - standard easeOut
      smoothWheel: true,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Handle scroll-based blur
    const handleScroll = () => {
      const heroHeight = window.innerHeight
      const scrollY = window.scrollY
      
      // Start blurring after hero section (100vh)
      if (scrollY > heroHeight) {
        const maxBlur = 20 // Maximum blur amount in pixels
        const blurProgress = Math.min((scrollY - heroHeight) / (heroHeight * 0.5), 1)
        setScrollBlur(blurProgress * maxBlur)
      } else {
        setScrollBlur(0)
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      lenis.destroy()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Plasma with scroll-based blur */}
      <div 
        className="fixed inset-0 z-0 transition-all duration-300 ease-out"
        style={{
          filter: `blur(${scrollBlur}px)`,
        }}
      >
        <Plasma 
          speed={0.7} 
          opacity={0.5} 
          scale={1}
          mouseInteractive={true}
          color="#3b82f6"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10 pointer-events-none">
        <div className="pointer-events-auto">
          <Navigation />
        </div>
        <main className="pointer-events-auto">
          <Hero />
          <About />
          <Events />
          <Members />
        </main>
        <div className="pointer-events-auto">
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default App
