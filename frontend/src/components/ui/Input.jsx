import React from 'react'

export default function Input({ className, ...props }) {
  return (
    <input
      className={
        'w-full p-3 rounded bg-gray-900/40 border border-white/10 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400/60 ' +
        (className || '')
      }
      {...props}
    />
  )
}

