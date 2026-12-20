import type {Configuration} from "webpack";

const configuration: Configuration = {
  target: "browserslist",
  entry: {
    "dev-env": "./dev-env/index.ts"
  },
  devtool: "source-map"
};

export default configuration;
