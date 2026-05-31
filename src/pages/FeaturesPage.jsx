import React from 'react'
import Features from '../components/Features'

export default function FeaturesPage(){
  return (
    <main className="min-h-screen bg-slate-50 py-16">
      <section className="container mx-auto px-6">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-10 shadow-xl">
          <h1 className="text-3xl font-bold text-navy">Features</h1>
          <p className="mt-3 text-gray-600 max-w-3xl">A complete suite of tools for customers, mechanics, and supervisors designed for trust, transparency, and fast service.</p>
        </div>
      </section>
      <section className="container mx-auto px-6 mt-10">
        <Features />
      </section>
    </main>
  )
}
