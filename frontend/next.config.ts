import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  turbopack: {
    // Silence the workspace root detection warning in monorepo layouts
    root: __dirname,
  },
};

export default nextConfig;
