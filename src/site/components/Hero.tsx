import { site } from '../../config/site'
import { highlights } from '../../content/facts'
import type { Content } from '../../content/es'
import { fill } from '../../lib/format'
import { Icon } from './Icon'

export function Hero({ t, years }: { t: Content; years: number }) {
  return <section id="inicio" className="hero" data-glow>
    <div className="container hero__grid">
      <div>
        <h1>{t.hero.titleStart} <em>{t.hero.titleAccent}</em> {t.hero.titleEnd}</h1>
        <p className="hero__intro">{fill(t.hero.intro, { years })}</p>
        <p className="hero__location"><Icon name="location_on" />{t.location}</p>
        <div className="actions">
          <a className="button button--primary" href="#contacto"><Icon name="send" />{t.actions.contact}</a>
          <a className="button" href={site.linkedin} target="_blank" rel="noreferrer"><Icon name="work" />{t.actions.linkedin}</a>
        </div>
      </div>
      <ul className="highlights">
        {highlights.map(({ id, icon }) => <li key={id} className="card" data-glow>
          <span className="tile"><Icon name={icon} /></span>
          <strong>{fill(t.highlights[id].title, { years })}</strong>
          <p>{t.highlights[id].body}</p>
        </li>)}
      </ul>
    </div>
  </section>
}
