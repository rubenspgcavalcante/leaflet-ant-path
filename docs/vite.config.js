import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const appDirectory = fileURLToPath(new URL("./app", import.meta.url));
const docsDirectory = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig(({ command }) => ({
  root: command === "serve" ? appDirectory : docsDirectory,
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

          if (pathname === pagesBase || pathname.startsWith(`${pagesBase}/`)) {
            const destination = pathname.slice(pagesBase.length) || "/";
            response.writeHead(302, { Location: `${destination}${query}` });
            response.end();
            return;
          }
          next();
        });
      },
    },
  ],
  resolve: {
    alias: {
      modules: `${appDirectory}/modules`,
      utils: `${appDirectory}/utils`,
    },
  },
  publicDir: false,
  build: {
    outDir: "build",
    sourcemap: true,
    rollupOptions: {
      input: fileURLToPath(new URL("./app.html", import.meta.url)),
    },
  },
}));
