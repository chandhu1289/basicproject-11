import React from 'react'
import { clsx } from '../../lib/clsx.js'

export default function Button({
  variant = 'primary',
  className,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-400/60'

  const styles = {
    primary:
      'bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_34px_rgba(99,102,241,0.45)]',
    secondary:
      'bg-white/5 border border-white/10 hover:bg-white/10',
    gradient:
      'bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-400 hover:to-sky-400 shadow-[0_0_40px_rgba(56,189,248,0.25)]',
  }

  const disabledStyles = props.disabled ? 'opacity-60 cursor-not-allowed' : ''
  return <button className={clsx(base, styles[variant], className, disabledStyles)} {...props} />
}

