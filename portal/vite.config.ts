import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { join } from "node:path";

export default defineConfig({
  plugins: [react()],
  root: join(import.meta.dirname),
  base: "/tanaka-skills-catalog/",
  build: {
    outDir: join(import.meta.dirname, "dist"),
    emptyOutDir: true,
  },
  publicDir: join(import.meta.dirname, "public"),
});