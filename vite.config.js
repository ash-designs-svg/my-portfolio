import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Placeholders are visible locally and on preview links, and left out of the live site.
    __SHOW_TODOS__: JSON.stringify(process.env.VERCEL_ENV !== 'production'),
  },
})
