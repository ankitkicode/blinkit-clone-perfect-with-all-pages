import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    allowedHosts: [
      'ws-edc-c-bdf-ed-mjajpbwzus.cn-hongkong-vpc.fcapp.run',
      'localhost',
      '127.0.0.1'
    ]
  }
})