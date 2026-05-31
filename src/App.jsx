import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import ErrorBoundary from './components/ErrorBoundary'
import Footer from './components/Footer'
import LandingPage from './pages/LandingPage'
import FeaturesPage from './pages/FeaturesPage'
import HowItWorksPage from './pages/HowItWorksPage'
import TrustPage from './pages/TrustPage'
import MechanicPage from './pages/MechanicPage'
import ContactPage from './pages/ContactPage'
import NotFound from './pages/NotFound'

export default function App(){
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <div className="font-sans text-gray-900 bg-white">
          <Navigation />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/trust" element={<TrustPage />} />
            <Route path="/mechanics" element={<MechanicPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </ErrorBoundary>
    </BrowserRouter>
  )
}
