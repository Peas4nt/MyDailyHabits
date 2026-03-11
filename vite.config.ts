import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path'

export default defineConfig({
    plugins: [
        react(),
        laravel({
            input: ['resources/js/main.tsx'],
            refresh: true,
        }),
        tailwindcss(),
    ],
    resolve: {
        alias: {
            "@": path.resolve("./resources/js/"),
            "@css": path.resolve("./resources/css/"),
            "@api": path.resolve("./resources/js/api"),
            "@components": path.resolve("./resources/js/components"),
            "@hooks": path.resolve("./resources/js/hooks"),
            "@pages": path.resolve("./resources/js/pages"),
            "@routes": path.resolve("./resources/js/routes"),
            "@types": path.resolve("./resources/js/types"),
            "@utils": path.resolve("./resources/js/utils"),
        },
    },
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
