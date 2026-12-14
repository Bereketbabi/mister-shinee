import path from "path"
import react from "@vitejs/plugin-react-swc"
import { defineConfig } from "vite"
import sitemap from 'vite-plugin-sitemap'

export default defineConfig({
  plugins: [
    react(),
    sitemap({ hostname: 'https://www.mistershinedetailing.com' })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}) 