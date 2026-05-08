import React from 'react'

export default function ProgressBar({ value = 0, gradient = 'from-indigo-500 to-sky-500' }) {
  const pct = Math.max(0, Math.min(100, Number(value)))
  return (
    <div className="mt-3 h-2 rounded-full bg-white/5 overflow-hidden border border-white/10">
      <div
        className={`h-full bg-gradient-to-r ${gradient}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

