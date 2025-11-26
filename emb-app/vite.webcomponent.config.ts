import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [react(), tailwindcss(),],
    define: {
        'process.env.NODE_ENV': JSON.stringify('production'),
    },
    build: {
        lib: {
            entry: resolve(__dirname, 'src/mainWebComponent.tsx'),
            name: 'EmbeddedWebApp',
            fileName: (format, entryName) => `index.js`,
            formats: ['iife'],
        },
        cssCodeSplit: false,
        outDir: resolve(__dirname, './dist/embed'),
        emptyOutDir: false,
    },
})
