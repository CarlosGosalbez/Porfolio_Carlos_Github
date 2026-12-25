import { projects } from '../../content/facts'
import type { Content } from '../../content/es'
import { Icon, type IconName } from './Icon'
import { Section } from './Section'

const rows = [['problem', 'flag'], ['role', 'person'], ['result', 'task_alt']] as const satisfies ReadonlyArray<[string, IconName]>
const asset = (path: string) => import.meta.env.BASE_URL + path

export function Projects({ t }: { t: Content }) {
  const { labels, items } = t.projects
  return <Section id="proyectos" title={t.projects.title} aside={t.projects.aside} tone="tint">
    <div className="projects">
      {projects.map((project) => {
        const copy = items[project.id]
        return <article key={project.id} className={`card project project--${project.id}`} data-glow data-reveal>
          <img className="project__image" src={asset(project.image.src)} srcSet={'small' in project.image ? `${asset(project.image.small)} 640w, ${asset(project.image.src)} ${project.image.width}w` : undefined} sizes="(max-width: 640px) 100vw, 400px" width={project.image.width} height={project.image.height} alt="" loading="lazy" />
          <div className="project__body">
            <p className="project__category">{copy.category}</p>
            <h3>{'logo' in project && <img src={asset(project.logo)} alt="" width={36} height={36} />}{copy.name}</h3>
            <p className="project__headline">{copy.headline}</p>
            <dl>{rows.map(([key, icon]) => <div key={key}><dt><Icon name={icon} />{labels[key]}</dt><dd>{copy[key]}</dd></div>)}</dl>
            <ul className="tags" aria-label={t.a11y.stack}>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
            <p className="project__status">{copy.status}</p>
            {'link' in project && <a className="link" href={project.link} target="_blank" rel="noreferrer">{labels.visit}<Icon name="arrow_outward" /></a>}
          </div>
        </article>
      })}
    </div>
  </Section>
}
