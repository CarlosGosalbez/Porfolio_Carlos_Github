import { aiPipeline } from '../../content/facts'
import type { Content } from '../../content/es'
import { Icon } from './Icon'
import { Section } from './Section'

export function AiTesting({ t }: { t: Content }) {
  return <Section id="ia" title={t.ai.title} aside={t.ai.intro} tone="feature">
    <ol className="pipeline">
      {aiPipeline.map(({ id, icon }) => <li key={id} className="card" data-glow data-reveal>
        <span className="tile"><Icon name={icon} /></span>
        <h3>{t.ai.steps[id].title}</h3>
        <p>{t.ai.steps[id].body}</p>
      </li>)}
    </ol>
  </Section>
}
