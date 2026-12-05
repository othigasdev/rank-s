import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    proxy: {
      // Redireciona chamadas de /anilist-img para o servidor do AniList
      '/anilist-img': {
        target: 'https://s4.anilist.co',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/anilist-img/, ''),
      },
    },
  }
})
