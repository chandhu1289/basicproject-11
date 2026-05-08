import React from 'react'

export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const alignClass = align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center'

  return (
    <div className={alignClass}>
      {eyebrow ? (
        <div className="text-indigo-300 text-sm tracking-widest uppercase">{eyebrow}</div>
      ) : null}
      {title ? <h2 className="mt-3 text-3xl sm:text-4xl font-bold">{title}</h2> : null}
      {description ? <p className="mt-4 text-gray-300/90 max-w-2xl mx-auto">{description}</p> : null}
    </div>
  )
}

