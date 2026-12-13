import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Vite build config replacing Create React App / react-scripts.
 * Outputs to dist/ for gh-pages deploy compatibility.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: false,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
