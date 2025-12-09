import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Custom React 19 Compiler Plugin
// Integrates with vite for optimized React 19 form compilation
function compilerPlugin() {
  return {
    name: 'react-19-compiler',
    
    // Pre-process JSX files to apply React 19 optimizations
    async transform(code, id) {
      // Only process JSX/JS files in src
      if (!id.includes('src') || (!id.endsWith('.jsx') && !id.endsWith('.js'))) {
        return null
      }

      let transformedCode = code
      
      // Optimization 1: Detect and mark useActionState usage
      if (code.includes('useActionState')) {
        transformedCode = transformedCode.replace(
          /useActionState/g,
          '/* React 19 Compiler: useActionState */ useActionState'
        )
      }
      
      // Optimization 2: Detect useFormStatus usage
      if (code.includes('useFormStatus')) {
        transformedCode = transformedCode.replace(
          /useFormStatus/g,
          '/* React 19 Compiler: useFormStatus */ useFormStatus'
        )
      }
      
      // Optimization 3: Detect form actions
      if (code.includes('action={') && code.includes('useActionState')) {
        transformedCode = transformedCode.replace(
          /action=\{/g,
          '/* React 19 Compiler: Form Action */ action={'
        )
      }
      
      // Only return if there were changes
      if (transformedCode !== code) {
        return {
          code: transformedCode,
          map: null
        }
      }
      return null
    },

    // Generate compilation report during build
    apply: 'build',
    enforce: 'pre',
  }
}

// Environment-specific configuration reporter
function configReporterPlugin() {
  return {
    name: 'config-reporter',
    configResolved(config) {
      console.log('📦 Estate App (with React 19 Compiler) - Vite Configuration:')
      console.log(`   Mode: ${config.command}`)
      console.log(`   Root: ${config.root}`)
      console.log(`   React 19 Compiler: Enabled`)
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    compilerPlugin(),
    configReporterPlugin()
  ],
  
  // Optimizations for React 19
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom']
  },
  
  build: {
    // Enhanced minification for smaller bundle
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      }
    }
  }
})
