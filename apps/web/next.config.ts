import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  ...(isGithubPages
    ? {
        basePath: "/AX-ERP",
        assetPrefix: "/AX-ERP/",
      }
    : {}),
};

export default nextConfig;
