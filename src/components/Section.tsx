import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  index: string
  title: string
  intro?: string
  children: ReactNode
}

export function Section({ id, index, title, intro, children }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} className="section" aria-labelledby={headingId} tabIndex={-1}>
      <div className="section-heading">
        <p className="section-index">{index}</p>
        <div>
          <h2 id={headingId}>{title}</h2>
          {intro ? <p className="section-intro">{intro}</p> : null}
        </div>
      </div>
      {children}
    </section>
  )
}
