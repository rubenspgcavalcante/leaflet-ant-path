import type {Configuration} from "webpack";

const entry = ["./src/plugin/styles.ts", "./src/plugin/main.ts"];

const configurations: Configuration[] = [
  {
    name: "umd",
    target: "browserslist",
    entry: {"leaflet-ant-path": entry},
    devtool: "source-map",
    externals: {
      leaflet: {
        root: "L",
        commonjs: "leaflet",
        commonjs2: "leaflet",
        amd: "leaflet"
      }
    }
  },
  {
    name: "esm",
    target: "browserslist",
    entry: {"leaflet-ant-path.esm": entry},
    devtool: "source-map",
    output: {
      filename: "[name].mjs",
      module: true,
      library: {type: "module"},
      clean: false
    },
    externalsType: "module",
    externals: {leaflet: "leaflet"}
  },
];

export default configurations;
