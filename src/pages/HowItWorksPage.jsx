import React from 'react'
import HowItWorks from '../components/HowItWorks'
import LivePreview from '../components/LivePreview'

export default function HowItWorksPage(){
  return (
    <main className="min-h-screen bg-slate-50 py-16">
      <section className="container mx-auto px-6">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-10 shadow-xl">
          <h1 className="text-3xl font-bold text-navy">How Mechanical App Solution Works</h1>
          <p className="mt-3 text-gray-600 max-w-3xl">Understand the booking and repair experience through a clear, modern timeline.</p>
        </div>
      </section>
      <section className="container mx-auto px-6 mt-10">
        <HowItWorks />
      </section>
      <section className="container mx-auto px-6 mt-16">
        <LivePreview />
      </section>
    </main>
  )
}
