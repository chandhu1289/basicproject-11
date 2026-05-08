import React from 'react'
import { clsx } from '../../lib/clsx.js'

export default function FeedbackIndicator({ tone = 'idle', children }) {
  const cfg = {
    idle: {
      wrap: 'bg-white/5 border-white/10 text-gray-300',
      dot: 'bg-indigo-400',
    },
    loading: {
      wrap: 'bg-white/5 border-white/10 text-indigo-200',
      dot: 'bg-indigo-400',
    },
    success: {
      wrap: 'bg-emerald-500/10 border-emerald-400/20 text-emerald-200',
      dot: 'bg-emerald-400',
    },
    warn: {
      wrap: 'bg-amber-500/10 border-amber-400/20 text-amber-200',
      dot: 'bg-amber-400',
    },
  }

  const c = cfg[tone] || cfg.idle

  return (
    <div className={clsx('flex items-center gap-2 rounded-xl border p-4', c.wrap)}>
      <span className={clsx('h-2 w-2 rounded-full shadow-[0_0_18px_rgba(99,102,241,0.7)]', c.dot)} />
      <div className="text-sm font-medium">{children}</div>
    </div>
  )
}

