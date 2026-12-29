import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

// Three pages: the generator, plus Datenschutz and Impressum (each its own
// HTML entry; nginx serves /datenschutz from datenschutz.html).
export default defineConfig({
  plugins: [react()],
  server: {port: 8100},
  build: {
    rollupOptions: {
      input: {main: 'index.html', datenschutz: 'datenschutz.html', impressum: 'impressum.html'},
    },
  },
})
