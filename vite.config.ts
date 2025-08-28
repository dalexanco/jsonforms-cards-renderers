import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    lib: {
      entry: "src/index.ts",
      name: "JsonFormsCardsRenderers",
      fileName: (format) => `index.${format}.js`,
      formats: ["es", "umd"],
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "@jsonforms/core",
        "@jsonforms/react",
        "@jsonforms/vanilla-renderers",
      ],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "@jsonforms/core": "JsonFormsCore",
          "@jsonforms/react": "JsonFormsReact",
          "@jsonforms/vanilla-renderers": "JsonFormsVanilla",
        },
      },
    },
    sourcemap: true,
    emptyOutDir: false,
  },
});
