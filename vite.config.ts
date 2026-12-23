import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  build: { copyPublicDir: !isSsrBuild },
  plugins: [react(), tailwindcss()],
}))
