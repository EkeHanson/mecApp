import React from 'react'
import { Link } from 'react-router-dom'

export default function CTA(){
  return (
    <section aria-labelledby="download" className="text-center py-12">
      <h2 id="download" className="text-2xl font-bold text-navy">Auto Repairs Just Got Smarter</h2>
      <p className="mt-2 text-gray-600">Book services, track repairs, and get matched with trusted mechanics today.</p>
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link to="/contact" className="px-5 py-3 bg-navy text-white rounded-md">Contact Our Team</Link>
        <Link to="/features" className="px-5 py-3 border border-gray-200 rounded-md">Explore Features</Link>
      </div>
    </section>
  )
}
