import React from 'react'

const navItems = [
  {label:'About Us', href:'#'},
  {label:'How It Works', href:'#howitworks'},
  {label:'Become A Mechanic', href:'#benefits'},
  {label:'Contact', href:'#'}
]

export default function Footer(){
  return (
    <footer className="bg-navy text-white mt-20 pb-8 pt-12">
      <div className="container mx-auto px-6 grid gap-8 lg:grid-cols-3">
        <div>
          <h3 className="font-bold text-lg">MECHANICAL APP SOLUTION</h3>
          <p className="mt-3 max-w-md text-sm text-slate-300">A premium platform connecting vehicle owners with verified mechanics in Port Harcourt, Lagos, and Abuja.</p>
        </div>
        <nav className="text-sm text-slate-300">
          <h4 className="font-semibold text-white mb-4">Quick links</h4>
          <ul className="space-y-3">
            {navItems.map(item=>(
              <li key={item.label}>
                <a href={item.href} className="hover:text-autoOrange transition-colors">{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm text-slate-300">
          <h4 className="font-semibold text-white mb-4">Legal</h4>
          <div className="space-y-3">
            <a href="#" className="block hover:text-autoOrange transition-colors">Privacy Policy</a>
            <a href="#" className="block hover:text-autoOrange transition-colors">Terms</a>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-white/10 pt-5 text-center text-sm text-slate-400">© {new Date().getFullYear()} Mechanical App Solution. All rights reserved.</div>
    </footer>
  )
}
