import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/happyminds",
  assetPrefix: "/happyminds",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

