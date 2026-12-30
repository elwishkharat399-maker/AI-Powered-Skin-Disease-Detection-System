import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    base: '/AI-Powered-Skin-Disease-Detection-System/',
  ],
  server: {
    port: 5173,
    host: true,
  },
})
