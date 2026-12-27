import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
  // 60 is for the small job photos on the service and town pages, so they load faster.
  images: { qualities: [60, 75] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/sitemap_index.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/page-sitemap.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      // Old copies of two pages that Google still lists.
      {
        source: "/property-cleanouts-2",
        destination: "/property-cleanouts/",
        permanent: true,
      },
      {
        source: "/property-cleanouts-2/",
        destination: "/property-cleanouts/",
        permanent: true,
      },
      {
        source: "/outdoor-yard-cleanup-2",
        destination: "/outdoor-yard-cleanup/",
        permanent: true,
      },
      {
        source: "/outdoor-yard-cleanup-2/",
        destination: "/outdoor-yard-cleanup/",
        permanent: true,
      },
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/home/",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
