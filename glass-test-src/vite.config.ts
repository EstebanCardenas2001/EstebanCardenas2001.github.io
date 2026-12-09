import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

// The page uses the live site's video, poster and CV (../images/…): keep those links as they
// are instead of letting Vite copy the files into the build
const keepSiteLinks = (): Plugin[] => [
  { name: 'keep-site-links', transformIndexHtml: { order: 'pre', handler: (html) => html.replace(/"\.\.\/(images\/|Esteban_Cardenas_CV\.pdf)/g, '"https://site.invalid/$1') } },
  { name: 'restore-site-links', transformIndexHtml: { order: 'post', handler: (html) => html.replaceAll('https://site.invalid/', '../') } },
]

// Builds the test page into ../glass-test (served next to the live site)
export default defineConfig({
  base: './',
  plugins: [...keepSiteLinks(), react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { outDir: process.env.OUT_DIR ?? 'dist', emptyOutDir: true },
})
