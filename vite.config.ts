import { cloudflare } from '@cloudflare/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { siteFiles } from './build/site-files.ts'
import { site } from './src/config/site.ts'

// `--mode pages` builds the static copy for GitHub Pages; the default builds the Cloudflare Worker.
export default defineConfig(({ mode }) => {
  const pages = mode === 'pages'
  return {
    base: pages ? site.pages.base : '/',
    plugins: [pages ? null : cloudflare(), react(), siteFiles()],
    build: {
      outDir: pages ? 'dist/pages' : 'dist/client',
      emptyOutDir: true,
    },
  }
})
