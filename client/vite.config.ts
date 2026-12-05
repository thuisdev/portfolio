import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const STATIC_EXT = new Set(['.pdf', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.ico', '.avif', '.woff', '.woff2'])

// Missing public files must not fall through to index.html. Source modules
// (/src/main.tsx, /@vite/client) are left for Vite.
function rejectMissingAssets(): Plugin {
  return {
    name: 'reject-missing-assets',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = decodeURIComponent((req.url ?? '').split('?')[0])
        const ext = path.extname(pathname).toLowerCase()
        if (!STATIC_EXT.has(ext)) return next()
        if (pathname.startsWith('/src/') || pathname.startsWith('/@') || pathname.startsWith('/node_modules/')) {
          return next()
        }

        const file = path.normalize(path.join(server.config.publicDir, pathname))
        if (!file.startsWith(path.normalize(server.config.publicDir))) {
          res.statusCode = 400
          res.setHeader('Content-Type', 'text/plain; charset=utf-8')
          res.end('Bad request')
          return
        }
        if (fs.existsSync(file)) return next()

        res.statusCode = 404
        res.setHeader('Content-Type', 'text/plain; charset=utf-8')
        res.end('Not found')
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    rejectMissingAssets(),
  ],
  server: {
    port: 3001,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  }
})
