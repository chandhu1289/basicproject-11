import React, { useEffect, useState } from 'react'

export default function TimerPill({ seconds = 120, running = true }) {
  const [left, setLeft] = useState(seconds)

  useEffect(() => {
    setLeft(seconds)
  }, [seconds])

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setLeft((v) => Math.max(0, v - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [running])

  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')

  return (
    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur">
      <span className="text-xs text-gray-300">Timer</span>
      <span className="font-mono text-sm tracking-wide text-indigo-200">{mm}:{ss}</span>
    </div>
  )
}

