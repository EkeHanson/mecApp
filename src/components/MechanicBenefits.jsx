import React from 'react'

const benefits = [
  {title:'More Customers', desc:'Attract vehicle owners in your city with verified listings.'},
  {title:'Higher Earnings', desc:'Competitive rates and clear payment terms.'},
  {title:'Verified Profile', desc:'Build trust with verification badges and reviews.'},
  {title:'Ratings & Reputation', desc:'Grow a strong reputation with every completed service.'},
  {title:'Flexible Working Hours', desc:'Accept jobs on your schedule with smart dispatch.'}
]

export default function MechanicBenefits(){
  return (
    <section aria-labelledby="benefits">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="benefits" className="text-2xl font-bold text-navy">Grow Your Mechanic Business</h2>
          <p className="mt-2 text-gray-600 max-w-2xl">Designed for mechanics who want higher visibility and dependable work.</p>
        </div>
        <div className="rounded-full border border-autoOrange/15 bg-autoOrange/5 px-5 py-3 text-sm text-autoOrange">Join the verified mechanic community</div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {benefits.map(benefit=>(
          <article key={benefit.title} className="rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-xl hover:-translate-y-1 transition-transform">
            <h3 className="text-lg font-semibold text-navy">{benefit.title}</h3>
            <p className="mt-3 text-sm text-gray-600 leading-6">{benefit.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
