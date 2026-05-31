import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHome, FiArrowLeft } from 'react-icons/fi'

export default function NotFound(){
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        {/* 404 Number */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-6"
        >
          <h1 className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-autoOrange to-orange-500">
            404
          </h1>
        </motion.div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-3">Page Not Found</h2>
        
        {/* Description */}
        <p className="text-gray-600 mb-8">
          Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.
        </p>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-autoOrange text-white rounded-full hover:brightness-105 transition-all shadow-lg shadow-autoOrange/30"
          >
            <FiHome size={18} />
            <span>Back to Home</span>
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-slate-300 text-navy rounded-full hover:border-autoOrange hover:text-autoOrange transition-all"
          >
            <FiArrowLeft size={18} />
            <span>Go Back</span>
          </button>
        </div>

        {/* Links to Key Pages */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <p className="text-sm text-gray-600 mb-4">Quick Links:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: 'Features', to: '/features' },
              { label: 'How It Works', to: '/how-it-works' },
              { label: 'Contact', to: '/contact' }
            ].map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm text-autoOrange hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
