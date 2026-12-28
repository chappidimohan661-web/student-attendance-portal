import { defineConfig, loadEnv } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), "");

    return {
        base: "./",

        resolve: {
            alias: {
                "@": fileURLToPath(
                    new URL("./src", import.meta.url)
                ),
                "@src": fileURLToPath(
                    new URL("./src", import.meta.url)
                )
            }
        },

        define: {
            __APP_ENV__: JSON.stringify(
                env.VITE_APP_ENV || mode
            )
        },

        build: {
            target: "es2020",
            sourcemap: false,
            minify: "esbuild",
            cssMinify: true,
            assetsInlineLimit: 4096,
            chunkSizeWarningLimit: 1000,
            rollupOptions: {
                output: {
                    entryFileNames: "assets/[name]-[hash].js",
                    chunkFileNames: "assets/[name]-[hash].js",
                    assetFileNames: "assets/[name]-[hash][extname]"
                }
            }
        },

        server: {
            host: "localhost",
            port: 5173
        }
    };
});