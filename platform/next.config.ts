import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "b46d1eb0c35a394632b39401a3064c4e.cdn.bubble.io",
      },
    ],
  },
};

export default nextConfig;
