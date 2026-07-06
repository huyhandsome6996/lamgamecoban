import type { NextConfig } from "next";

// Tên repo GitHub — dùng làm basePath khi deploy lên GitHub Pages
// (vì repo không phải <user>.github.io nên URL sẽ là https://<user>.github.io/<repo>/)
const GITHUB_REPO = "lamgamecoban";

// Khi build cho GitHub Pages (set GITHUB_ACTIONS=true trong build:gh script)
const isGithubPagesBuild = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  // Standalone cho dev server thông thường, export cho GitHub Pages
  output: isGithubPagesBuild ? "export" : "standalone",

  // GitHub Pages cần basePath & assetPrefix = /<repo>/ + trailingSlash
  ...(isGithubPagesBuild
    ? {
        basePath: `/${GITHUB_REPO}`,
        assetPrefix: `/${GITHUB_REPO}/`,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),

  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
