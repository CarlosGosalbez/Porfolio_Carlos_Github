import type { Language } from '../../content'
import { experience, sectors } from '../../content/facts'
import type { Content } from '../../content/es'
import { formatPeriod } from '../../lib/format'
import { Icon } from './Icon'
import { Section } from './Section'

export function Experience({ t, language }: { t: Content; language: Language }) {
  const copy = t.experience
  return <Section id="experiencia" title={copy.title}>
    <ol className="timeline">
      {experience.map(({ id, from, to, company, ...entry }) => <li key={id} className={`timeline__item${to ? '' : ' timeline__item--current'}`} data-reveal>
        <div className="timeline__when"><span className="stage">{copy.items[id].stage}</span><span>{formatPeriod(from, to, language, copy.present)}</span></div>
        <div className="card" data-glow>
          <h3>{copy.items[id].role}</h3>
          <p className="timeline__company">{copy.companies[company]}</p>
          <p>{copy.items[id].detail}</p>
          {'stack' in entry && <ul className="tags" aria-label={t.a11y.stack}>{entry.stack.map((item) => <li key={item}>{item}</li>)}</ul>}
        </div>
      </li>)}
    </ol>
    <div className="sectors" data-reveal>
      <h3>{copy.sectorsTitle}</h3>
      <ul className="chips">{sectors.map(({ id, icon }) => <li key={id}><Icon name={icon} />{copy.sectors[id]}</li>)}</ul>
    </div>
  </Section>
}
