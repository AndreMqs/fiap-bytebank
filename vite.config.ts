import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom', '@emotion/react', '@emotion/styled'],
  },
  optimizeDeps: {
    include: ['@emotion/react', '@emotion/styled'],
  },
  server: {
    host: true,         // escuta em 0.0.0.0 (resolve issues com VPN/WSL/containers)
    port: 3000,         // força porta
    strictPort: true,   // se estiver ocupada, falha (mostra o problema)
    open: true,         // abre o navegador automaticamente
  }
})
