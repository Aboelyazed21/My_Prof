import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/My_Prof/",
  plugins: [react()],
  build: {
    // Flat output: assets sit beside index.html so the built site can be
    // published as a single set of files without nested folders.
    assetsDir: "",
    rollupOptions: {
      output: {
        // One JS file, no dynamic-import chunks. The deploy path cannot create
        // folders and a missing chunk breaks the whole page, so nothing is split.
        inlineDynamicImports: true,
        manualChunks: undefined,
      },
    },
  },
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
});