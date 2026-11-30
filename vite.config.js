import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
    plugins: [tailwindcss()],
    build: {
        rollupOptions: {
            input: {
                main: resolve(import.meta.dirname, 'index.html'),
                lessons: resolve(import.meta.dirname, 'lessons.html'),
                about: resolve(import.meta.dirname, 'about.html'),
                faq: resolve(import.meta.dirname, 'faq.html'),
                contact: resolve(import.meta.dirname, 'contact.html'),
            },
        },
    },
})