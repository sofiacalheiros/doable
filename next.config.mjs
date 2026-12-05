/** @type {import('next').NextConfig} */

// On GitHub Pages the app is served from a sub-path (/doable). The deploy
// workflow sets GITHUB_PAGES=true; local dev/build stay at the root.
const repo = "doable";
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? `/${repo}` : "";

const nextConfig = {
  reactStrictMode: true,
  output: "export", // static site (./out) — no server needed, works on Pages
  images: {
    unoptimized: true, // required for static export
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
  },
  ...(isPages && { basePath, assetPrefix: `${basePath}/` }),
  // Exposed to the client so public asset paths (/images, /videos) get the prefix.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
