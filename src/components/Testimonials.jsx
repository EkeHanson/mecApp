import React from 'react'

const testimonials = [
  {name:'Chinwe K.', role:'Customer', text:'Quick, reliable and transparent. My car was fixed in under 30 minutes.'},
  {name:'Emeka O.', role:'Mechanic', text:'I get steady jobs and fair pay. The verification made clients trust me.'}
]

export default function Testimonials(){
  return (
    <section aria-labelledby="testimonials">
      <h2 id="testimonials" className="text-2xl font-bold text-navy">What People Are Saying</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {testimonials.map(t=> (
          <blockquote key={t.name} className="p-6 bg-white rounded-xl shadow">
            <p className="text-gray-700">“{t.text}”</p>
            <footer className="mt-4 text-sm text-gray-500">— {t.name}, {t.role}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
