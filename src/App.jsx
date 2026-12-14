import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Lenis from 'lenis'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'
import ContactModal from './components/ContactModal'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import { SUITE_TABS } from './data/indiaData'

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [contactSubject, setContactSubject] = useState('')
  const [activeSuiteTab, setActiveSuiteTab] = useState(SUITE_TABS[0].id)

  useEffect(() => {
    try {
      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
      })

      let animationFrameId
      function raf(time) {
        lenis.raf(time)
        animationFrameId = requestAnimationFrame(raf)
      }
      animationFrameId = requestAnimationFrame(raf)

      return () => {
        cancelAnimationFrame(animationFrameId)
        lenis.destroy()
      }
    } catch (e) {
      console.warn('Lenis initialization fallback to native scroll', e)
    }
  }, [])

  const handleOpenContact = (subject = 'General Inquiry') => {
    setContactSubject(subject)
    setContactModalOpen(true)
  }

  const handleCloseContact = () => {
    setContactModalOpen(false)
  }

  const handleJumpToSuite = (tabId) => {
    setActiveSuiteTab(tabId)
    const el = document.getElementById('suite')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen india-aurora-wash text-[#FFFFFF] font-sans selection:bg-[#FF671F]/30 selection:text-white relative flex flex-col">
        <Navbar
          onOpenContact={handleOpenContact}
          onJumpToSuite={handleJumpToSuite}
        />

        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  activeSuiteTab={activeSuiteTab}
                  onChangeSuiteTab={setActiveSuiteTab}
                  onJumpToSuite={handleJumpToSuite}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                  onOpenContact={handleOpenContact}
                />
              }
            />
            <Route
              path="/about"
              element={<AboutPage onOpenContact={handleOpenContact} />}
            />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route
              path="*"
              element={
                <HomePage
                  activeSuiteTab={activeSuiteTab}
                  onChangeSuiteTab={setActiveSuiteTab}
                  onJumpToSuite={handleJumpToSuite}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                  onOpenContact={handleOpenContact}
                />
              }
            />
          </Routes>
        </div>

        <Footer onOpenContact={handleOpenContact} />

        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onOpenContact={handleOpenContact}
          />
        )}

        {contactModalOpen && (
          <ContactModal
            key={contactSubject}
            initialSubject={contactSubject}
            isOpen={contactModalOpen}
            onClose={handleCloseContact}
          />
        )}
      </div>
    </BrowserRouter>
  )
}
