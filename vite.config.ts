import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import nitro from 'vite-plugin-nitro'

export default defineConfig({
  plugins: [
    react(),
    nitro({
      // Add server middleware configuration here
    })
  ]
})