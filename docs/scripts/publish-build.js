import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const buildDirectory = resolve("build");
const outputDirectory = resolve(".");
const pagesDirectory = resolve(buildDirectory, "pages");

cpSync(resolve(buildDirectory, "app.html"), resolve(outputDirectory, "index.html"));
rmSync(resolve(outputDirectory, "assets"), { force: true, recursive: true });
cpSync(resolve(buildDirectory, "assets"), resolve(outputDirectory, "assets"), { recursive: true });

rmSync(pagesDirectory, { force: true, recursive: true });
mkdirSync(pagesDirectory, { recursive: true });
cpSync(resolve(buildDirectory, "app.html"), resolve(pagesDirectory, "index.html"));
cpSync(resolve(buildDirectory, "assets"), resolve(pagesDirectory, "assets"), { recursive: true });
cpSync(resolve(outputDirectory, "404.html"), resolve(pagesDirectory, "404.html"));
writeFileSync(resolve(pagesDirectory, ".nojekyll"), "");
