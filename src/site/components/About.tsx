import { approach, careerPaths, education, skills } from '../../content/facts'
import type { Content } from '../../content/es'
import { Icon } from './Icon'
import { Section } from './Section'

export function Skills({ t }: { t: Content }) {
  return <Section id="competencias" title={t.skills.title} aside={t.skills.aside}>
    <div className="grid grid--4">
      {skills.map(({ id, icon, items }) => <article key={id} className="card" data-glow data-reveal>
        <span className="tile"><Icon name={icon} /></span>
        <h3>{t.skills.groups[id]}</h3>
        <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>)}
    </div>
    <h3 className="subtitle" data-reveal>{t.career.title}</h3>
    <div className="grid grid--2">
      {careerPaths.map(({ id, icon, roles }) => <article key={id} className="card card--accent" data-glow data-reveal>
        <span className="tile"><Icon name={icon} /></span>
        <p className="card__kicker">{t.career.items[id].level}</p>
        <h4>{t.career.items[id].title}</h4>
        <p>{t.career.items[id].body}</p>
        <ul className="tags">{roles.map((role) => <li key={role}>{role}</li>)}</ul>
      </article>)}
    </div>
  </Section>
}

export function Approach({ t }: { t: Content }) {
  return <Section id="metodo" title={t.approach.title} aside={t.approach.story} tone="tint">
    <div className="grid grid--3">
      {approach.map(({ id, icon }) => <article key={id} className="card" data-glow data-reveal>
        <span className="tile"><Icon name={icon} /></span>
        <h3>{t.approach.items[id].title}</h3>
        <p>{t.approach.items[id].body}</p>
      </article>)}
    </div>
  </Section>
}

export function Education({ t }: { t: Content }) {
  return <Section id="formacion" title={t.education.title}>
    <div className="grid grid--3">
      {education.map(({ id, icon }) => <article key={id} className="card" data-glow data-reveal>
        <span className="tile"><Icon name={icon} /></span>
        <h3>{t.education.items[id].title}</h3>
        <p>{t.education.items[id].detail}</p>
      </article>)}
    </div>
  </Section>
}
