import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/* Shown in the footer. Resolved at build time so the page ships a date rather
   than a client-side clock. */
const buildDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
}).format(new Date())

export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_DATE__: JSON.stringify(buildDate),
  },
  server: { port: 5173 },
  build: {
    target: 'es2020',
  },
})
