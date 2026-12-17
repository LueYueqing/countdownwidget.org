import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    BUILD_TIME: new Date().toISOString(),
  },
  cacheComponents: true,
  async redirects() {
    return [
      { source: "/my", destination: "/dashboard/timers", permanent: true },
      { source: "/billing-update", destination: "/dashboard/billing", permanent: false },
      { source: "/accounts/password/change", destination: "/dashboard/password", permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: "/embed.js",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ]
  },
  serverExternalPackages: ["sharp", "stripe"],
  partialPrefetching: true,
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
