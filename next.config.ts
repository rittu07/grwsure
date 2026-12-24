import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Canonicals and the sitemap use trailing slashes, so pages are served that way too.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
