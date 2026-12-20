import { cpSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const buildDirectory = resolve("build");
const outputDirectory = resolve(".");

cpSync(resolve(buildDirectory, "app.html"), resolve(outputDirectory, "index.html"));
rmSync(resolve(outputDirectory, "assets"), {force: true, recursive: true});
cpSync(resolve(buildDirectory, "assets"), resolve(outputDirectory, "assets"), {recursive: true});
