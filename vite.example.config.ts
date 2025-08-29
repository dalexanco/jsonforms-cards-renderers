import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  root: "src/example",
  build: {
    outDir: "../../dist-example",
    emptyOutDir: true,
  },
  server: {
    port: 3000,
  },
});
