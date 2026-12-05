import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5173 },
  build: {
    // Vite inlines assets under 4kB as data URIs. That was burying ~35kB of
    // icons and small WebPs inside the main bundle, on the critical path and
    // uncacheable on their own. As separate files they are fetched lazily, so
    // the ones below the fold cost nothing until they are scrolled to.
    assetsInlineLimit: 0,
  },
})
