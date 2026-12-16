import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  base: "/Virtual_Smoke/",
  build: {
    outDir: "docs",
  },
  publicDir: "public",
});
