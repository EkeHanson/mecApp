import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'
import HeroIllustration from './illustrations/HeroIllustration'

export default function Hero(){
  return (
    <header className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-[#0F172A]/90 to-transparent pointer-events-none" />
      <div className="absolute -left-16 top-28 h-72 w-72 rounded-full bg-autoOrange/15 blur-3xl" />
      <div className="absolute right-20 top-52 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
      <div className="relative container mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.7}}>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-autoOrange mb-4">MECHANICAL APP SOLUTION</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight max-w-3xl">Professional Mechanics Delivered To Your Location In Minutes</h1>
          <p className="mt-6 text-gray-300 max-w-2xl text-lg">Book verified mechanics, track arrivals live, get transparent pricing, and enjoy stress-free vehicle repairs anywhere in Port Harcourt, Lagos, and Abuja.</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="inline-flex items-center justify-center px-7 py-4 bg-autoOrange text-white rounded-full shadow-2xl shadow-autoOrange/20 hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-autoOrange">Book A Mechanic</Link>
            <Link to="/mechanics" className="inline-flex items-center justify-center px-7 py-4 border border-white/15 rounded-full text-white/90 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-autoOrange">Become A Mechanic</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2"><FiCheckCircle className="h-4 w-4" /> Verified Mechanics</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2"><FiCheckCircle className="h-4 w-4" /> Live GPS Tracking</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2"><FiCheckCircle className="h-4 w-4" /> Secure Payments</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2"><FiCheckCircle className="h-4 w-4" /> Engineer Supervision</span>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} transition={{duration:0.8}} className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-xl">
            <div className="glass rounded-[2rem] border border-white/10 p-6 shadow-2xl shadow-black/20">
              <HeroIllustration />
            </div>
            <div className="absolute -right-8 top-10 h-28 w-28 rounded-full bg-autoOrange/10 blur-3xl" />
            <div className="absolute left-8 -bottom-10 h-20 w-20 rounded-full bg-white/10 blur-3xl" />
          </div>
        </motion.div>
      </div>
      <div className="container mx-auto px-6 pb-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-xs text-slate-300">
          <div className="rounded-3xl bg-white/5 p-4">Verified mechanics across 3 cities</div>
          <div className="rounded-3xl bg-white/5 p-4">Live ETA tracking in-app</div>
          <div className="rounded-3xl bg-white/5 p-4">Secure, escrow payments</div>
          <div className="rounded-3xl bg-white/5 p-4">Engineer-supervised repairs</div>
        </div>
      </div>
    </header>
  )
}
