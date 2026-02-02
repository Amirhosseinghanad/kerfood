// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ["@tanstack/react-query"],
    force: true,
    esbuildOptions: {
      target: "es2019", // ترنسپایل به سطح پایین‌تر
    },
  },
  ssr: {
    noExternal: ["@tanstack/react-query"],
  },
  build: {
    target: "es2019", // خروجی بیلد هم ساده‌تر بشه
  },
  server: {
    port: 3000,
  },
});
