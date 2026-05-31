import React from 'react'

const trustItems = [
  {title:'Mechanic Verification', desc:'Identity checks and service screening for every mechanic.'},
  {title:'Secure Payments', desc:'Escrow settlement only after repair approval.'},
  {title:'Engineer Audits', desc:'Senior technicians audit quality and parts usage.'},
  {title:'Customer Protection', desc:'Dispute support, service guarantees, and receipts.'}
]

const stats = [
  {value:'10+', label:'Verified Mechanics'},
  {value:'24/7', label:'Support'},
  {value:'5 min', label:'Response Target'},
  {value:'100%', label:'Transparent Pricing'}
]

export default function TrustSafety(){
  return (
    <section aria-labelledby="trust">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="trust" className="text-2xl font-bold text-navy">Built On Trust</h2>
          <p className="mt-2 text-gray-600 max-w-2xl">Every repair is backed by safety checks, secure workflows, and clear accountability.</p>
        </div>
        <div className="rounded-full border border-autoOrange/15 bg-autoOrange/5 px-5 py-3 text-sm text-autoOrange">Trusted by drivers and mechanics alike</div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {trustItems.map(item=>(
          <article key={item.title} className="rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-gray-600">{item.desc}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(stat=>(
          <div key={stat.label} className="rounded-[1.75rem] border border-slate-200/70 bg-white p-6 text-center shadow-lg">
            <div className="text-3xl font-bold text-autoOrange">{stat.value}</div>
            <p className="mt-2 text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
