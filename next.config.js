const withMDX = require("@zeit/next-mdx")({
  extension: /\.mdx?$/,
});
module.exports = withMDX({
  reactStrictMode: true,
  pageExtensions: ["js", "jsx", "mdx"],
});
