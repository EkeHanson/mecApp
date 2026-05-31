import React from 'react'

const cities = [
  {name:'Port Harcourt', tag:'Pilot Launch', phase: 'Live now', description:'Core coverage for repairs, roadside support, and on-demand service.'},
  {name:'Lagos', tag:'Phase 2', phase: 'Next', description:'City-wide mechanics with faster response and emergency dispatch.'},
  {name:'Abuja', tag:'Phase 3', phase: 'Soon', description:'Trusted mechanics, premium supervision, and business partnerships.'}
]

export default function Coverage(){
  return (
    <section aria-labelledby="coverage">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="coverage" className="text-2xl font-bold text-navy">Launching Across Nigeria</h2>
          <p className="mt-2 text-gray-600 max-w-2xl">A phased rollout designed for consistency, quality, and rapid growth.</p>
        </div>
        <div className="rounded-full border border-autoOrange/15 bg-autoOrange/5 px-5 py-3 text-sm text-autoOrange">3-city rollout roadmap</div>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {cities.map(city=>(
          <article key={city.name} className="group rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl">
            <div className="inline-flex items-center gap-3 rounded-full bg-autoOrange/10 px-4 py-2 text-sm font-semibold text-autoOrange">{city.tag}</div>
            <h3 className="mt-5 text-xl font-semibold text-navy">{city.name}</h3>
            <p className="mt-3 text-sm text-gray-600">{city.description}</p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gray-500">
              <span className="h-2 w-2 rounded-full bg-autoOrange" />{city.phase}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
