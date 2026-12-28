import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/reactcomponent/',  // Replace with your actual repo name
  plugins: [react()],
})