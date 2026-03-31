// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Industrial_LM/', // 👈 添加这一行，注意前后都有斜杠
})
