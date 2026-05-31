import React from 'react'
import MechanicBenefits from '../components/MechanicBenefits'
import CTA from '../components/CTA'

export default function MechanicPage(){
  return (
    <main className="min-h-screen bg-slate-50 py-16">
      <section className="container mx-auto px-6">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-10 shadow-xl">
          <h1 className="text-3xl font-bold text-navy">For Mechanics</h1>
          <p className="mt-3 text-gray-600 max-w-3xl">A clear path to grow income, credibility, and bookings with our verified mechanic platform.</p>
        </div>
      </section>
      <section className="container mx-auto px-6 mt-10">
        <MechanicBenefits />
      </section>
      <section className="container mx-auto px-6 mt-16">
        <CTA />
      </section>
    </main>
  )
}
