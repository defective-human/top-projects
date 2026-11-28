import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";

export default {
  mode: "development",
  entry: "./src/index.js",
  output: {
    filename: "main.js",
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },
  // For bundling html
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/template.html",
    }),
  ],
  //----------------------------------//
  module: {
    rules: [
      // Image files we reference in our HTML template, e.g. as the src of an <img>
      // {
      //   test: /\.html$/i,
      //   use: ["html-loader"],
      // },
      // Images we use in our JavaScript, where we will need to import the files
      {
        test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
        type: "asset/resource",
      },
    ],
  },
  /* 
    so that any error messages reference files and lines from our development code and not the 
    jumbled mess inside our single bundled .js file
  */
  // devtool: "eval-source-map",
  /*
    by default, webpack-dev-server will only auto-restart when it detects any changes to files we 
    import into our JavaScript bundle, so our HTML template will be ignored
  */
  devServer: {
    watchFiles: ["./src/template.html"],
  },
};
