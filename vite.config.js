import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { routePaths } from './src/routePaths.js'

// Static hosts serve directory index files on direct visits and reloads.
function routeEntryPages() {
  return {
    name: 'route-entry-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const entry = bundle['index.html']
        if (!entry || entry.type !== 'asset') this.error('Missing built index.html')
        for (const path of Object.values(routePaths)) {
          if (path === '/') continue
          this.emitFile({ type: 'asset', fileName: `${path.slice(1)}/index.html`, source: entry.source })
        }
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), routeEntryPages()],
  server: {
    port: 5173,
    open: true
  }
})
