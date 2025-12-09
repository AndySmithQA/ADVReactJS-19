import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// Vite + SWC compiler for React 19
export default defineConfig({
  plugins: [react()],
})
