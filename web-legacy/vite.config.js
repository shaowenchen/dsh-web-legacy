import { defineConfig } from 'vite'

// Offline legacy build: Safari 14 / iOS 14 WebView is the floor.
// `base: './'` keeps every asset reference relative so the same dist works
// under /legacy/ (or any other prefix the Host plugin mounts it at).
export default defineConfig({
  base: './',
  build: {
    target: 'safari14',
    outDir: 'dist',
    assetsDir: 'assets',
    cssCodeSplit: false,
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        entryFileNames: 'assets/index-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5177,
    strictPort: true,
  },
})
