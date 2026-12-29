import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/work/:slug", destination: "/projects/:slug", permanent: true },
      { source: "/work", destination: "/#projects", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
