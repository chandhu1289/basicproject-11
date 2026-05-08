import React from 'react'
import { clsx } from '../../lib/clsx.js'

export default function FeatureCard({ icon, title, desc, className }) {
  return (
    <div className={clsx('glass p-6 transition hover:translate-y-[-2px] hover:bg-white/7', className)}>
      <div className="text-indigo-300 text-sm tracking-widest uppercase">{icon}</div>
      <h3 className="mt-3 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-gray-300/90 text-sm leading-relaxed">{desc}</p>
    </div>
  )
}

