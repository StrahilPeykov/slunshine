import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [{
      source: "/release/lyubov-lyubov-teaser.mp4",
      destination: "/release/lubov-lubov-teaser.mp4",
      permanent: true,
    }];
  },
};

export default nextConfig;
