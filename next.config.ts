import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
    // Load remote and local images directly so an unavailable image optimizer
    // cannot turn the whole page into a blank/504 response.
    unoptimized: true,
  },
  experimental: {},
};

export default nextConfig;
