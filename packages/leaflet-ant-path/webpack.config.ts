import * as path from "path";
import ESLintPlugin from "eslint-webpack-plugin";
import "webpack-dev-server";
import type {Configuration} from "webpack";
import development from "./webpack/development";
import loaders from "./webpack/loaders";
import production from "./webpack/production";

const nodeEnv = process.env.NODE_ENV;

if (nodeEnv !== "development" && nodeEnv !== "production") {
  throw new Error("Set NODE_ENV to development or production before running webpack.");
}

const commonConfiguration: Configuration = {
  mode: nodeEnv,
  output: {
    path: path.resolve("./dist"),
    clean: false,
    filename: "[name].js",
    globalObject: "this",
    library: {
      name: "leaflet-ant-path",
      type: "umd"
    }
  },
  devServer: {
    static: {
      directory: path.resolve("./dev-env")
    },
    hot: true
  },
  plugins: [new ESLintPlugin({extensions: ["ts"], emitWarning: true, failOnError: false})],
  module: {rules: loaders},
  resolve: {
    extensions: [".ts", ".js", ".json"]
  }
};

const configuration: Configuration | Configuration[] =
  nodeEnv === "development"
    ? {...commonConfiguration, ...development}
    : production.map(environment => ({
        ...commonConfiguration,
        ...environment,
        output: {...commonConfiguration.output, ...environment.output},
        experiments: {...commonConfiguration.experiments, ...environment.experiments}
      }));

export default configuration;
