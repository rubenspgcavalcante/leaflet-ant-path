import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const appDirectory = fileURLToPath(new URL("./app", import.meta.url));

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/leaflet-ant-path/" : "/",
  plugins: [
    react(),
    {
      name: "showcase-dev-entry",
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          if (request.url === "/leaflet-ant-path" || request.url === "/leaflet-ant-path/") {
            response.writeHead(302, { Location: "/" });
            response.end();
            return;
          }

          if (request.url === "/" || request.url === "/index.html") {
            request.url = "/app.html";
          }
          next();
        });
      }
    }
  ],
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
}));
