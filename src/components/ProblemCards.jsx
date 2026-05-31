import React from 'react'
import { motion } from 'framer-motion'
import { FiUserX, FiDollarSign, FiClock, FiPackage, FiShield } from 'react-icons/fi'

const problems = [
  {icon: FiUserX, title: 'Fake Mechanics', desc: 'Unverified providers with unreliable work and no accountability.'},
  {icon: FiDollarSign, title: 'Hidden Charges', desc: 'Unexpected fees appear after service completion.'},
  {icon: FiClock, title: 'Delayed Repairs', desc: 'Slow response times and unclear timelines.'},
  {icon: FiPackage, title: 'Counterfeit Parts', desc: 'Non-genuine components that compromise safety.'},
  {icon: FiShield, title: 'Lack Of Trust', desc: 'No reviews, no verification, no confidence.'}
]

export default function ProblemCards(){
  return (
    <section aria-labelledby="problems">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="problems" className="text-2xl font-bold text-navy">Tired Of Unreliable Mechanics?</h2>
          <p className="mt-2 text-gray-600 max-w-2xl">We solve the most common automotive service risks so every repair feels secure.</p>
        </div>
        <div className="rounded-3xl border border-autoOrange/15 bg-autoOrange/5 px-5 py-4 text-sm text-navy">Trusted in Port Harcourt, Lagos & Abuja.</div>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5">
        {problems.map((problem,index)=>{
          const Icon = problem.icon
          return (
            <motion.article key={problem.title} whileHover={{y:-6}} transition={{duration:0.25}} className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-autoOrange/10 text-autoOrange"><Icon className="h-6 w-6" /></div>
              <h3 className="mt-5 text-lg font-semibold text-navy">{problem.title}</h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">{problem.desc}</p>
              <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 rounded-full bg-autoOrange/5 blur-2xl opacity-70" />
            </motion.article>
          )
        })}
      </div>

      <div className="mt-10 rounded-[2rem] border border-slate-200/70 bg-slate-950/95 p-8 text-white shadow-2xl">
        <h4 className="text-lg font-semibold">How Mechanical App Solution fixes these</h4>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-white/5 p-4">Verified profiles, identity checks, and mechanic ratings.</div>
          <div className="rounded-3xl bg-white/5 p-4">Upfront pricing, transparent invoices, and secure payment flow.</div>
          <div className="rounded-3xl bg-white/5 p-4">Live tracking, ETA alerts, and full service visibility.</div>
          <div className="rounded-3xl bg-white/5 p-4">Genuine repair parts and engineering supervision for quality.</div>
        </div>
      </div>
    </section>
  )
}
