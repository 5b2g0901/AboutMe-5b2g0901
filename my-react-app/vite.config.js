import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/AboutMe-5b2g0901/", // 💡 Thay AboutMe-5b2g0901 thành tên Repository trên GitHub của bạn
})