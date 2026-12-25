import { site } from '../../config/site'
import { careerPaths } from '../../content/facts'
import type { Content } from '../../content/es'
import { navLinks } from '../../content/nav'
import { Icon } from './Icon'

export function Footer({ t }: { t: Content }) {
  return <footer className="footer">
    <div className="container footer__grid">
      <div className="footer__brand">
        <span className="brand__mark" aria-hidden="true">{site.initials}</span>
        <div>
          <strong>{site.name}</strong>
          <p>{careerPaths[0].roles[0]}</p>
          <p>{t.location}</p>
        </div>
      </div>
      <nav className="footer__nav" aria-label={t.a11y.footerNav}>
        {navLinks(t).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
      <div className="footer__actions">
        <a className="button button--primary" href="#contacto"><Icon name="send" />{t.actions.contact}</a>
        <a className="button" href={site.linkedin} target="_blank" rel="noreferrer"><Icon name="work" />{t.actions.linkedin}</a>
      </div>
    </div>
    <div className="container footer__bottom">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <a href="#inicio">{t.actions.top}<Icon name="arrow_upward" /></a>
    </div>
  </footer>
}
