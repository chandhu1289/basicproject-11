import React from 'react'
import { clsx } from '../../lib/clsx.js'

export default function GlassCard({ className, children, ...props }) {
  return (
    <div className={clsx('glass p-7', className)} {...props}>
      {children}
    </div>
  )
}

