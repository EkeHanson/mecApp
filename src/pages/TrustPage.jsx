import React from 'react'
import TrustSafety from '../components/TrustSafety'
import Coverage from '../components/Coverage'

export default function TrustPage(){
  return (
    <main className="min-h-screen bg-slate-50 py-16">
      <section className="container mx-auto px-6">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-10 shadow-xl">
          <h1 className="text-3xl font-bold text-navy">Trust & Safety</h1>
          <p className="mt-3 text-gray-600 max-w-3xl">A deeper look at the verification, payments, and support systems that protect every repair.</p>
        </div>
      </section>
      <section className="container mx-auto px-6 mt-10">
        <TrustSafety />
      </section>
      <section className="container mx-auto px-6 mt-16">
        <Coverage />
      </section>
    </main>
  )
}
