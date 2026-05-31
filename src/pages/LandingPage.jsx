import React from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import ProblemCards from '../components/ProblemCards'
import CTA from '../components/CTA'
import Testimonials from '../components/Testimonials'

export default function LandingPage(){
  return (
    <main className="space-y-24">
      <Hero />
      <section className="container mx-auto px-6">
        <ProblemCards />
      </section>
      <section className="container mx-auto px-6">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-10 shadow-xl">
          <h2 className="text-2xl font-bold text-navy">Explore More Details</h2>
          <p className="mt-3 text-gray-600 max-w-2xl">Select a page to dive deeper into our platform, service process, and trust framework.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Link to="/features" className="rounded-3xl border border-slate-200 p-6 hover:border-autoOrange/40 hover:shadow-lg">
              <p className="font-semibold text-navy">Features</p>
              <p className="mt-2 text-sm text-gray-600">See the complete service toolkit for drivers and mechanics.</p>
            </Link>
            <Link to="/how-it-works" className="rounded-3xl border border-slate-200 p-6 hover:border-autoOrange/40 hover:shadow-lg">
              <p className="font-semibold text-navy">How It Works</p>
              <p className="mt-2 text-sm text-gray-600">Follow the end-to-end repair journey in a clear timeline.</p>
            </Link>
            <Link to="/trust" className="rounded-3xl border border-slate-200 p-6 hover:border-autoOrange/40 hover:shadow-lg">
              <p className="font-semibold text-navy">Trust & Safety</p>
              <p className="mt-2 text-sm text-gray-600">Discover our verification, auditing, and payment guarantees.</p>
            </Link>
          </div>
        </div>
      </section>
      <section className="container mx-auto px-6">
        <Testimonials />
      </section>
      <section className="container mx-auto px-6">
        <CTA />
      </section>
    </main>
  )
}
