import React from 'react'
import { motion } from 'framer-motion'
import { FiMapPin, FiMap, FiTool } from 'react-icons/fi'

const steps = [
  {title: 'Book A Mechanic', icon: FiMapPin, desc: 'Enter your location, vehicle details, and service need.'},
  {title: 'Track In Real-Time', icon: FiMap, desc: 'Follow your mechanic’s profile and live route as they approach.'},
  {title: 'Get Repaired', icon: FiTool, desc: 'Approve an inspection, supervise repairs, and pay securely.'}
]

export default function HowItWorks(){
  return (
    <section aria-labelledby="howitworks">
      <h2 id="howitworks" className="text-2xl font-bold text-navy">How Mechanical App Solution Works</h2>
      <p className="mt-2 text-gray-600 max-w-2xl">A seamless booking experience, from request to repair completion.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {steps.map((step, index)=>{
          const Icon = step.icon
          return (
            <motion.div key={step.title} initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay:index * 0.12}} className="relative rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-xl">
              <div className="absolute left-1/2 top-0 h-1/2 w-1 rounded-full bg-autoOrange/20 -translate-x-1/2 sm:hidden" />
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-autoOrange/10 text-autoOrange"><Icon className="h-6 w-6" /></div>
              <h3 className="mt-6 text-xl font-semibold text-navy">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">{step.desc}</p>
            </motion.div>
          )
        })}
      </div>
      <div className="mt-10 flex justify-center">
        <div className="relative h-2 w-4/5 overflow-hidden rounded-full bg-slate-200/60">
          <motion.div initial={{width:0}} whileInView={{width:'100%'}} transition={{duration:1}} className="h-full rounded-full bg-autoOrange" />
        </div>
      </div>
    </section>
  )
}
