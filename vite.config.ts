import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // PENTING: Ganti 'NAMA_REPO_ANDA' dengan nama repositori GitHub Anda.
  // Contoh: jika URL repo Anda adalah https://github.com/user/my-app,
  // maka base-nya adalah '/my-app/'.
  base: '/robotic-spacial-detection/', 
  plugins: [react()],
})
