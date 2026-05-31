import React from 'react'

export default function ContactPage(){
  return (
    <main className="min-h-screen bg-slate-50 py-16">
      <section className="container mx-auto px-6">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-12 shadow-xl">
          <h1 className="text-3xl font-bold text-navy">Contact</h1>
          <p className="mt-4 text-gray-600 max-w-3xl">Have questions or want to book a mechanic directly? Reach out and our team will assist with fast support.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-autoOrange">Support</p>
              <p className="mt-3 text-lg font-semibold text-navy">support@mechanicalapp.co</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-autoOrange">Phone</p>
              <p className="mt-3 text-lg font-semibold text-navy">+234 800 123 4567</p>
            </div>
          </div>
          <div className="mt-10 rounded-3xl bg-slate-50 p-6">
            <p className="font-semibold text-navy">Need a mechanic now?</p>
            <p className="mt-2 text-gray-600">Visit the home page to book instantly or message our support team for urgent assistance.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
