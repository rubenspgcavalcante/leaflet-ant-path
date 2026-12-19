const path = require("path");
const loaders = require("./webpack/loaders");
const ESLintPlugin = require("eslint-webpack-plugin");
const envConfs = {
    development: require("./webpack/development"),
    production: require("./webpack/production")
};

const {NODE_ENV} = process.env;

let configuration = {
    mode: NODE_ENV,
    output: {
        path: path.resolve("./dist"),
        clean: NODE_ENV === "production",
        filename: "[name].js",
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
    plugins: [new ESLintPlugin({extensions: ["js"], emitWarning: true, failOnError: false})],
    module: {
      rules: loaders
    }
};

if (!NODE_ENV) {
    throw {message: "Please define your NODE_ENV"};
}

configuration = Object.assign({}, configuration, envConfs[NODE_ENV]);
module.exports = configuration;
