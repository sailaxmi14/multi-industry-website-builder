import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  // The backend only accepts requests from this address (CLIENT_URL), so stop
  // with a clear error instead of moving to another port.
  server: {
    port: 5173,
    strictPort: true,
  },
})
