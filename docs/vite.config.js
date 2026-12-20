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
          const requestUrl = request.url ?? "/";
          const queryIndex = requestUrl.indexOf("?");
          const pathname = queryIndex === -1 ? requestUrl : requestUrl.slice(0, queryIndex);
          const query = queryIndex === -1 ? "" : requestUrl.slice(queryIndex);
          const pagesBase = "/leaflet-ant-path";

          if (pathname.startsWith(`${pagesBase}/assets/`)) {
            request.url = `${pathname.slice(pagesBase.length)}${query}`;
            next();
            return;
          }

          if (pathname === pagesBase || pathname === `${pagesBase}/`) {
            response.writeHead(302, { Location: "/" });
            response.end();
            return;
          }

          if (pathname.startsWith(`${pagesBase}/`)) {
            response.writeHead(302, { Location: `${pathname.slice(pagesBase.length)}${query}` });
            response.end();
            return;
          }

          if (pathname === "/" || pathname === "/index.html") {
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
