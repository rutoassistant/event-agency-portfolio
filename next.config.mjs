/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
};

// Static-export mode (GitHub Pages / Cloudflare Pages / any static host):
// `cacheComponents`/`partialPrefetching` are unsupported with output:'export',
// so build with NEXT_EXPORT=1 to emit a fully static `out/` directory.
if (process.env.NEXT_EXPORT === "1") {
  nextConfig.output = "export";
  nextConfig.cacheComponents = false;
  nextConfig.partialPrefetching = false;
  // Serve under a subpath (e.g. GitHub Pages: BASE_PATH=/event-agency-portfolio)
  nextConfig.basePath = process.env.BASE_PATH || "";
}

export default nextConfig;
