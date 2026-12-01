import type { NextConfig } from "next";

const isFullStackServer =
  process.env.NEXT_FULLSTACK === "true" || process.env.VERCEL === "1";

const nextConfig: NextConfig = {
  ...(isFullStackServer ? {} : { output: "export" }),
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
