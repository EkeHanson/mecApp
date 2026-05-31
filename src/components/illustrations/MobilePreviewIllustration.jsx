import React from 'react'

export default function MobilePreviewIllustration(){
  return (
    <svg viewBox="0 0 520 400" className="w-full h-auto" role="img" aria-label="Illustration of mobile app screens for booking and tracking mechanics">
      <defs>
        <linearGradient id="phone-glow" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="50" y="30" width="170" height="340" rx="44" fill="#0F172A" opacity="0.95" />
      <rect x="190" y="50" width="170" height="300" rx="40" fill="#11203A" />
      <rect x="330" y="80" width="130" height="260" rx="36" fill="#15243A" />
      <rect x="72" y="54" width="126" height="16" rx="8" fill="#fff" opacity="0.08" />
      <rect x="210" y="80" width="100" height="16" rx="8" fill="#fff" opacity="0.08" />
      <rect x="345" y="102" width="82" height="14" rx="7" fill="#fff" opacity="0.08" />
      <rect x="70" y="90" width="126" height="230" rx="32" fill="#0E1E33" />
      <rect x="208" y="108" width="126" height="202" rx="32" fill="#0C1728" />
      <rect x="343" y="124" width="86" height="214" rx="30" fill="#0F172A" />
      <g fill="#fff" opacity="0.72">
        <circle cx="108" cy="146" r="6" />
        <circle cx="108" cy="194" r="6" />
        <circle cx="108" cy="242" r="6" />
        <circle cx="108" cy="290" r="6" />
      </g>
      <rect x="230" y="148" width="76" height="16" rx="8" fill="#F97316" />
      <rect x="230" y="180" width="76" height="12" rx="6" fill="#fff" opacity="0.15" />
      <rect x="230" y="204" width="76" height="12" rx="6" fill="#fff" opacity="0.12" />
      <rect x="230" y="228" width="76" height="12" rx="6" fill="#fff" opacity="0.12" />
      <rect x="230" y="260" width="76" height="14" rx="7" fill="#fff" opacity="0.08" />
      <rect x="352" y="154" width="56" height="12" rx="6" fill="#fff" opacity="0.15" />
      <rect x="352" y="180" width="56" height="12" rx="6" fill="#fff" opacity="0.12" />
      <rect x="352" y="206" width="56" height="12" rx="6" fill="#fff" opacity="0.12" />
      <rect x="352" y="234" width="56" height="12" rx="6" fill="#fff" opacity="0.08" />
      <rect x="66" y="344" width="78" height="18" rx="9" fill="#fff" opacity="0.08" />
      <rect x="200" y="336" width="110" height="22" rx="11" fill="#fff" opacity="0.08" />
      <rect x="320" y="354" width="48" height="12" rx="6" fill="#fff" opacity="0.08" />
      <circle cx="110" cy="84" r="6" fill="#fff" opacity="0.3" />
      <circle cx="220" cy="78" r="6" fill="#fff" opacity="0.3" />
      <circle cx="370" cy="90" r="6" fill="#fff" opacity="0.25" />
      <path d="M88 130 C110 112 150 118 178 140 C200 156 227 169 246 190" fill="none" stroke="#F97316" strokeWidth="5" strokeLinecap="round" />
      <path d="M205 240 C225 220 250 228 272 250 C295 272 330 265 345 280" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
      <rect x="42" y="18" width="424" height="388" rx="48" fill="url(#phone-glow)" opacity="0.45" />
    </svg>
  )
}
