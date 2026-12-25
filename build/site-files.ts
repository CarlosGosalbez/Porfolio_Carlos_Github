// Fills index.html and writes robots.txt and sitemap.xml from config and copy, so nothing is typed twice.
import type { Plugin } from 'vite'
import { site } from '../src/config/site.ts'
import { careerPaths, skills } from '../src/content/facts.ts'
import { es } from '../src/content/es.ts'
import { fill, yearsSince } from '../src/lib/format.ts'

const escape = (text: string) => text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`)

export function siteFiles(): Plugin {
  const years = yearsSince(site.careerStart)
  const description = fill(es.meta.description, { years })
  const url = `${site.url}/`
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url,
    jobTitle: careerPaths[0].roles[0],
    description,
    address: { '@type': 'PostalAddress', addressLocality: site.locality, addressCountry: site.countryCode },
    sameAs: [site.linkedin],
    knowsAbout: skills.flatMap((group) => group.items),
  }
  const values: Record<string, string> = {
    lang: site.defaultLanguage,
    title: es.meta.title,
    description,
    locale: es.meta.locale,
    loading: es.meta.loading,
    name: site.name,
    initials: site.initials,
    linkedin: site.linkedin,
    url,
    image: `${url}og.png`,
    themeColor: site.themeColor.light,
  }

  // GitHub Pages sends no custom headers: the policy travels in the page. frame-ancestors only works as a header.
  const pagesCsp = site.csp.replace("; frame-ancestors 'none'", '').replace("connect-src 'self'", `connect-src 'self' ${site.url}`)
  let pages = false

  return {
    name: 'site-files',
    configResolved(config) {
      pages = config.mode === 'pages'
    },
    transformIndexHtml(html) {
      const charset = '<meta charset="UTF-8" />'
      return html
        .replace(charset, pages ? `${charset}\n    <meta http-equiv="Content-Security-Policy" content="${escape(pagesCsp)}" />` : charset)
        .replace(/\{\{(\w+)\}\}/g, (match, key: string) => (key in values ? escape(values[key]) : match))
        .replace('<!--json-ld-->', `<script type="application/ld+json">${JSON.stringify(person).replaceAll('<', '\\u003c')}</script>`)
    },
    generateBundle() {
      if (this.environment.name !== 'client') return
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nDisallow: /api/\n\nContent-Signal: search=yes, ai-input=yes, ai-train=no\n\nSitemap: ${url}sitemap.xml\n` })
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}</loc></url>\n</urlset>\n` })
    },
  }
}
