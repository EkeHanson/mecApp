import React from 'react'

export default function HeroIllustration(){
  return (
    <svg viewBox="0 0 520 420" className="w-full h-auto" role="img" aria-label="Illustration of live mechanic dispatch dashboard">
      <defs>
        <linearGradient id="hero-glow" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="panel-gradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <rect x="20" y="20" width="480" height="380" rx="36" fill="url(#panel-gradient)" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
      <circle cx="110" cy="92" r="70" fill="url(#hero-glow)" />
      <rect x="50" y="280" width="180" height="90" rx="24" fill="#15243A" />
      <rect x="280" y="270" width="180" height="120" rx="28" fill="#192E4B" />
      <rect x="60" y="50" width="120" height="22" rx="12" fill="#F97316" opacity="0.96" />
      <text x="60" y="67" fill="#fff" fontSize="10" fontWeight="700">LIVE REQUEST</text>
      <rect x="300" y="290" width="140" height="16" rx="8" fill="#fff" opacity="0.08" />
      <rect x="300" y="314" width="100" height="14" rx="7" fill="#fff" opacity="0.06" />
      <rect x="300" y="338" width="110" height="14" rx="7" fill="#fff" opacity="0.06" />
      <rect x="300" y="362" width="80" height="14" rx="7" fill="#fff" opacity="0.06" />
      <rect x="70" y="100" width="130" height="120" rx="24" fill="#112030" stroke="#fff" strokeOpacity="0.06" strokeWidth="1.5" />
      <circle cx="111" cy="143" r="8" fill="#F97316" />
      <rect x="190" y="115" width="210" height="180" rx="26" fill="#0D1624" stroke="#fff" strokeOpacity="0.05" strokeWidth="1.5" />
      <path d="M210 160 C240 120 280 120 310 160 S360 214 390 198" fill="none" stroke="#F97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
      <circle cx="210" cy="160" r="8" fill="#fff" />
      <circle cx="310" cy="160" r="8" fill="#fff" />
      <circle cx="390" cy="198" r="8" fill="#F97316" />
      <rect x="70" y="235" width="160" height="26" rx="12" fill="#fff" opacity="0.08" />
      <rect x="70" y="268" width="140" height="18" rx="9" fill="#fff" opacity="0.06" />
      <rect x="90" y="304" width="120" height="18" rx="9" fill="#fff" opacity="0.06" />
      <rect x="80" y="340" width="100" height="18" rx="9" fill="#fff" opacity="0.06" />
      <rect x="80" y="370" width="120" height="14" rx="7" fill="#fff" opacity="0.04" />
      <g opacity="0.9">
        <circle cx="390" cy="310" r="12" fill="#F97316" />
        <circle cx="394" cy="306" r="4" fill="#fff" />
      </g>
      <rect x="70" y="195" width="64" height="12" rx="6" fill="#fff" opacity="0.06" />
      <rect x="70" y="215" width="90" height="10" rx="5" fill="#fff" opacity="0.05" />
      <rect x="80" y="29" width="200" height="120" rx="22" fill="#15243A" opacity="0.9" />
      <rect x="96" y="45" width="168" height="16" rx="8" fill="#fff" opacity="0.08" />
      <rect x="96" y="72" width="130" height="14" rx="7" fill="#fff" opacity="0.06" />
      <rect x="96" y="96" width="100" height="12" rx="6" fill="#fff" opacity="0.05" />
      <rect x="96" y="120" width="160" height="12" rx="6" fill="#fff" opacity="0.05" />
    </svg>
  )
}
