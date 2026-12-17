import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: false,
  turbopack: {
    root: __dirname,
  },
  allowedDevOrigins: ["172.30.80.1"],
};

export default nextConfig;
