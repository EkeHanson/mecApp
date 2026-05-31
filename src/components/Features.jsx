import React from 'react'
import { motion } from 'framer-motion'
import { FiShield, FiMapPin, FiMessageSquare, FiLock, FiTool, FiZap, FiAlertTriangle, FiTruck, FiStar, FiGlobe } from 'react-icons/fi'

const features = [
  {icon: FiShield, title:'Verified Mechanics', desc:'Local, certified technicians with real reviews.'},
  {icon: FiMapPin, title:'GPS Tracking', desc:'Live route updates from pickup to repair.'},
  {icon: FiMessageSquare, title:'In-App Chat', desc:'Message your mechanic without leaving the app.'},
  {icon: FiLock, title:'Secure Escrow Payments', desc:'Pay only after the work is verified.'},
  {icon: FiTool, title:'Engineer Supervision', desc:'Senior engineers audit every repair.'},
  {icon: FiZap, title:'Fast Response Time', desc:'Rapid dispatch when you need help most.'},
  {icon: FiAlertTriangle, title:'Emergency Assistance Ready', desc:'Roadside support for urgent breakdowns.'},
  {icon: FiTruck, title:'Vehicle Management', desc:'Track service history and upcoming maintenance.'},
  {icon: FiStar, title:'Ratings & Reviews', desc:'Transparent ratings for every mechanic.'},
  {icon: FiGlobe, title:'Multi-City Coverage', desc:'Port Harcourt, Lagos, Abuja and growing.'}
]

export default function Features(){
  return (
    <section aria-labelledby="features">
      <h2 id="features" className="text-2xl font-bold text-navy">Everything You Need For Stress-Free Auto Repairs</h2>
      <p className="mt-2 text-gray-600 max-w-2xl">A premium toolkit built to reduce risk, save time, and keep you driving.</p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {features.map((feature, index)=> {
          const Icon = feature.icon
          return (
            <motion.div key={feature.title} whileHover={{y:-6, scale:1.01}} transition={{type:'spring', stiffness:220}} className="group p-5 bg-white rounded-3xl shadow-lg border border-slate-200/70 hover:border-autoOrange/40">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-autoOrange/10 text-autoOrange text-xl"><Icon className="h-6 w-6" /></div>
              <h3 className="mt-4 text-lg font-semibold text-navy">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-gray-500">{feature.desc}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
