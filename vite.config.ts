import { copyFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * GitHub Pages serves 404.html for addresses without a file, such as those of the views.
 * With a copy of the app there, reloading a view opens that view.
 */
const githubPagesFallback = (): Plugin => {
  let outDir = ''

  return {
    name: 'github-pages-fallback',
    apply: 'build',
    configResolved: ({ root, build }) => {
      outDir = resolve(root, build.outDir)
    },
    closeBundle: () => copyFileSync(join(outDir, 'index.html'), join(outDir, '404.html')),
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), githubPagesFallback()],
  // Only the path: the router uses it as the prefix of its routes
  base: '/exam-forge/',
})
