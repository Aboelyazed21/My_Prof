import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/My_Prof/",
  plugins: [react()],
  build: {
    // Flat output: assets sit beside index.html so the built site can be
    // published as a single set of files without nested folders.
    assetsDir: "",
  },
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
});