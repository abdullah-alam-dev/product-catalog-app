/**
 * The app is exported as static HTML so it can be hosted on GitHub Pages.
 *
 * GitHub Pages serves this project from /product-catalog-app, so the base path
 * is only applied when GITHUB_PAGES=true (set in .github/workflows/deploy.yml).
 * Local `npm run dev` / `npm run build` keep serving from "/".
 */
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages ? "/product-catalog-app" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  reactStrictMode: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    // GitHub Pages has no image optimisation server.
    unoptimized: true,
  },
  env: {
    // Exposed to the client so paths to files in /public can include the base path.
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
