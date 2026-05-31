import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  {label:'Home', to:'/'},
  {label:'Features', to:'/features'},
  {label:'How It Works', to:'/how-it-works'},
  {label:'Trust', to:'/trust'},
  {label:'Mechanics', to:'/mechanics'},
  {label:'Contact', to:'/contact'}
]

export default function Navigation(){
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/10 bg-white/95 backdrop-blur-xl">
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="text-base sm:text-lg font-semibold text-navy hover:text-autoOrange transition-colors">
            Mechanical App Solution
          </NavLink>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-autoOrange/50"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-slate-600 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-full h-0.5 bg-slate-600 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-full h-0.5 bg-slate-600 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2 lg:gap-3 text-sm text-slate-600">
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({isActive}) => 
                  `rounded-full px-3 lg:px-4 py-2 transition whitespace-nowrap ${isActive ? 'bg-autoOrange/10 text-autoOrange' : 'hover:bg-slate-100'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
          <nav className="flex flex-col gap-2 text-sm text-slate-600 pb-2">
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsMenuOpen(false)}
                className={({isActive}) => 
                  `rounded-lg px-4 py-3 transition ${isActive ? 'bg-autoOrange/10 text-autoOrange' : 'hover:bg-slate-100'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}