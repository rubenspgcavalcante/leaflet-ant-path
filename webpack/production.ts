import type {Configuration} from "webpack";

const configuration: Configuration = {
  target: ["web", "es5"],
  entry: {
    "leaflet-ant-path.es6": ["./src/plugin/styles.ts", "./src/plugin/main.ts"],
    "leaflet-ant-path": [
      require.resolve("core-js/es/symbol"),
      require.resolve("core-js/es/reflect"),
      "./src/plugin/styles.ts",
      "./src/plugin/main.ts"
    ]
  },
  devtool: "source-map",
  externals: {
    leaflet: {
      root: "L",
      commonjs: "leaflet",
      commonjs2: "leaflet",
      amd: "leaflet"
    }
  }
};

export default configuration;
