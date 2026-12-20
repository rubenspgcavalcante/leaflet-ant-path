import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const appDirectory = fileURLToPath(new URL("./app", import.meta.url));

export default defineConfig({
  base: "/leaflet-ant-path/",
  plugins: [react()],
  resolve: {
    alias: {
      modules: `${appDirectory}/modules`,
      utils: `${appDirectory}/utils`
    }
  },
  publicDir: false,
  build: {
    outDir: "build",
    sourcemap: true,
    rollupOptions: {
      input: fileURLToPath(new URL("./app.html", import.meta.url))
    }
  }
});
