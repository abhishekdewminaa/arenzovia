import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  outputFileTracingRoot: path.join(__dirname),
  staticPageGenerationTimeout: 180,
  experimental: {
    cpus: 4,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
