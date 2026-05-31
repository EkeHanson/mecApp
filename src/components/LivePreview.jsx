import React from 'react'
import { motion } from 'framer-motion'
import MobilePreviewIllustration from './illustrations/MobilePreviewIllustration'

const screens = [
  {
    title:'Customer Dashboard',
    status:'Active request',
    details:['Mechanic arriving in 4 minutes', 'Transparent estimate ready', 'Live route visible']
  },
  {
    title:'Track Mechanic',
    status:'On the way',
    details:['Live GPS route', 'Mechanic profile', 'ETA updates']
  },
  {
    title:'Secure Payment',
    status:'Confirmed',
    details:['Escrow release after repair', 'Secure digital receipt', 'No hidden fees']
  }
]

export default function LivePreview(){
  return (
    <section aria-labelledby="preview">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="preview" className="text-2xl font-bold text-navy">Live App Preview</h2>
          <p className="mt-2 text-gray-600 max-w-2xl">A polished preview of the customer flow from booking to payment.</p>
        </div>
        <span className="rounded-full border border-autoOrange/20 bg-autoOrange/5 px-4 py-2 text-sm text-autoOrange">Mobile UX • Glassmorphism • Real-time data</span>
      </div>
      <div className="mt-10 rounded-[2rem] border border-slate-200/70 bg-white/5 p-6 shadow-2xl shadow-black/10">
        <MobilePreviewIllustration />
      </div>
      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {screens.map((screen, index)=>(
          <motion.div key={screen.title} initial={{opacity:0, y:18}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay:index * 0.15}} className="relative overflow-hidden rounded-[2rem] border border-slate-200/70 bg-slate-950/95 p-6 shadow-xl shadow-black/10">
            <div className="absolute -left-10 top-10 h-24 w-24 rounded-full bg-autoOrange/10 blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span className="font-semibold text-white">{screen.title}</span>
                <span className="rounded-2xl bg-white/5 px-3 py-1 text-xs text-slate-200">{screen.status}</span>
              </div>
              <div className="mt-6 space-y-4">
                {screen.details.map(detail=>(
                  <div key={detail} className="flex items-start gap-3 rounded-3xl bg-white/5 p-4">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-autoOrange" />
                    <p className="text-sm text-slate-300">{detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/80 p-4">
                <div className="h-2.5 w-full rounded-full bg-slate-800" />
                <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                  <span>progress</span>
                  <span>{screen.details.length * 25}%</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
