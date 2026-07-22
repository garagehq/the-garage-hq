module.exports = {
  reactStrictMode: true,
  // Static HTML export so the site can be served by GitHub Pages.
  output: "export",
  // GitHub Pages can't run Next's image optimization server.
  images: { unoptimized: true },
  // Emit /route/index.html so paths resolve without a server rewrite.
  trailingSlash: true,
};
