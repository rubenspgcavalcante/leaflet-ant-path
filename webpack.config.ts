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

const environment = nodeEnv === "development" ? development : production;

const configuration: Configuration = {
  mode: nodeEnv,
  output: {
    path: path.resolve("./dist"),
    clean: nodeEnv === "production",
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
  },
  ...environment
};

export default configuration;
