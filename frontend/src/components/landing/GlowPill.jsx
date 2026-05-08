import React from 'react'

export default function GlowPill({ children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200/90 backdrop-blur">
      <span className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_22px_rgba(99,102,241,0.65)]" />
      <span className="text-xs sm:text-sm tracking-wide">{children}</span>
    </div>
  )
}

