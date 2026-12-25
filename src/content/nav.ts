import type { Content } from './es'

/** Page sections, in order: header and footer share them. */
export const navLinks = (t: Content) => [
  ['ia', t.nav.ai],
  ['experiencia', t.nav.experience],
  ['proyectos', t.nav.projects],
  ['competencias', t.nav.skills],
  ['metodo', t.nav.approach],
  ['contacto', t.nav.contact],
] as const
