import { defineConfig } from 'vite'

import { nitro } from "nitro/vite";

export default defineConfig({
  plugins: [// Required for Nitro server layer
  // Add other plugins as needed
  require('@vitejs/plugin-node-server'), nitro()],
  server: {
    // Nitro server configuration will be added here
  }
})