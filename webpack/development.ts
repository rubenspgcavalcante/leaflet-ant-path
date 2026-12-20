import type {Configuration} from "webpack";

const configuration: Configuration = {
  entry: {
    "dev-env": [
      require.resolve("core-js/es/symbol"),
      require.resolve("core-js/es/reflect"),
      "./dev-env/index.ts"
    ]
  },
  devtool: "source-map"
};

export default configuration;
