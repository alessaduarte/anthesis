import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Caminhos relativos: o site funciona em qualquer pasta da hospedagem
  base: './',
  plugins: [react()],
})
