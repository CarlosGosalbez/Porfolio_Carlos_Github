import { useState } from 'react'
import { site } from '../../config/site'
import { languages, type Language } from '../../content'
import type { Content } from '../../content/es'
import { navLinks } from '../../content/nav'
import type { Theme } from '../hooks/useTheme'
import { Icon } from './Icon'

type Props = { t: Content; language: Language; setLanguage: (language: Language) => void; theme: Theme; toggleTheme: () => void }

export function Header({ t, language, setLanguage, theme, toggleTheme }: Props) {
  const [open, setOpen] = useState(false)

  return <header className="header">
    <div className="container header__inner">
      <a className="brand" href="#inicio" onClick={() => setOpen(false)}><span className="brand__mark" aria-hidden="true">{site.initials}</span><span>{site.name}</span></a>
      <nav id="nav" className={`nav${open ? ' nav--open' : ''}`} aria-label={t.a11y.nav}>
        {navLinks(t).map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="header__tools">
        <div className="switch" role="group" aria-label={t.a11y.language}>
          {languages.map((code) => <button key={code} type="button" aria-pressed={language === code} onClick={() => setLanguage(code)}>{code.toUpperCase()}</button>)}
        </div>
        <button type="button" className="icon-button" onClick={toggleTheme} aria-label={theme === 'dark' ? t.a11y.toLight : t.a11y.toDark}><Icon name={theme === 'dark' ? 'light_mode' : 'dark_mode'} /></button>
        <button type="button" className="icon-button header__menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav" aria-label={open ? t.a11y.close : t.a11y.menu}><Icon name={open ? 'close' : 'menu'} /></button>
      </div>
    </div>
  </header>
}
