import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A second dev server needs its own build folder (Next allows one dev server per folder): NEXT_DIST_DIR=.next-3001
  distDir: process.env.NEXT_DIST_DIR || ".next",
  cacheComponents: true,
  partialPrefetching: true,
  // The engine reads its static data files (public TMDB + MovieLens aggregates) at request time.
  outputFileTracingIncludes: {
    "/api/pool": ["./data/**/*"],
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "image.tmdb.org" }],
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
