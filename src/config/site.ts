// Single place for identity, URLs and limits. Used by the app, the Worker and the build.
// Ships in the browser bundle: the notification address is a Worker secret (NOTIFY_TO).
export const site = {
  name: 'Carlos Gosálbez',
  initials: 'CG',
  linkedin: 'https://www.linkedin.com/in/carlosgosalbez/',
  url: 'https://carlosgosalbez.pages.dev',
  /** GitHub Pages copy: static only, so its form posts to `url`. */
  pages: { origin: 'https://carlosgosalbez.github.io', base: '/Porfolio_Carlos_Github/', repository: 'https://github.com/CarlosGosalbez/Porfolio_Carlos_Github.git' },
  /** Same policy as public/_headers (a test keeps them equal); the Pages copy gets it as a meta tag. */
  csp: "default-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
  locality: 'Alicante',
  countryCode: 'ES',
  careerStart: '2018-09',
  defaultLanguage: 'es',
  storageKeys: { language: 'carlos-portfolio-language', theme: 'carlos-portfolio-theme' },
  themeColor: { light: '#f7f7ff', dark: '#0b0d1c' },
} as const

export const contact = {
  endpoint: '/api/contact',
  retentionDays: 30,
  recoveryDays: 7,
  maxBodyBytes: 10_000,
  limits: {
    name: { min: 2, max: 120 },
    email: { min: 6, max: 254 },
    company: { min: 0, max: 160 },
    role: { min: 2, max: 120 },
    description: { min: 10, max: 3000 },
  },
  /** Resend only delivers from this sender to the address that owns the Resend account. */
  notify: {
    api: 'https://api.resend.com/emails',
    from: 'Portfolio <onboarding@resend.dev>',
    subject: 'Portafolio: ',
    labels: { name: 'Nombre', email: 'Email', company: 'Empresa', role: 'Puesto', missing: 'No indicada' },
  },
} as const
