import type {RuleSetRule} from "webpack";

const loaders: RuleSetRule[] = [
  {
    test: /\.tsx?$/,
    exclude: /node_modules|~/,
    use: {
      loader: "ts-loader",
      options: {configFile: "tsconfig.webpack.json", transpileOnly: true}
    }
  },
  {
    test: /\.js$/,
    exclude: /node_modules|~/,
    loader: "babel-loader"
  },
  {
    test: /\.css$/,
    use: ["style-loader", "css-loader"]
  },
  {
    test: /\.(scss|sass)$/,
    use: ["style-loader", "css-loader", "sass-loader"]
  },
  {test: /\.(woff2?|svg)$/, loader: "url-loader"},
  {test: /\.(ttf|eot|png|jpe?g)$/, loader: "file-loader"}
];

export default loaders;
