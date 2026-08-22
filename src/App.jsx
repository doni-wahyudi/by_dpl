import { LanguageProvider } from './context/LanguageContext'
import { useState, useEffect } from 'react'
import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProblemSolution from './components/ProblemSolution'
import BeforeAfter from './components/BeforeAfter'
import TrustBadges from './components/TrustBadges'
import Products from './components/Products'
import MaterialShowcase from './components/MaterialShowcase'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import BrandStory from './components/BrandStory'
import SizeGuide from './components/SizeGuide'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import FloatingWA from './components/FloatingWA'

export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <LanguageProvider>
      {/* Sticky header: announcement bar hides on mobile scroll to save space */}
      <div className="sticky top-0 z-50">
        <div className={`transition-all duration-300 md:block ${scrolled ? 'max-h-0 overflow-hidden opacity-0' : 'max-h-12 opacity-100'}`}>
          <AnnouncementBar />
        </div>
        <Navbar />
      </div>

      <main>
        <Hero />
        <TrustBadges />
        <ProblemSolution />
        <BeforeAfter />
        <Products />
        <MaterialShowcase />
        <Features />
        <Testimonials />
        <BrandStory />
        <SizeGuide />
        <FAQ />
      </main>

      <Footer />
      <FloatingWA />
    </LanguageProvider>
  )
}
