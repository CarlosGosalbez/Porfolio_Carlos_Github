import type { ReactNode } from 'react'

export function Section({ id, title, aside, tone, children }: { id: string; title: string; aside?: string; tone?: 'tint' | 'feature'; children: ReactNode }) {
  return <section id={id} className={`section${tone ? ` section--${tone}` : ''}`} aria-labelledby={`${id}-title`}>
    <div className="container">
      <header className="section__header" data-reveal>
        <h2 id={`${id}-title`}>{title}</h2>
        {aside && <p>{aside}</p>}
      </header>
      {children}
    </div>
  </section>
}
