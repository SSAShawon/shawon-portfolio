import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components + Partial Prefetching are the Next.js 16 defaults.
  // The whole site is static content, so every route is prerendered at build
  // time (enforced with `ensureStatic` in app/layout.tsx).
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,

  images: {
    // 85 is used for large project covers; 75 everywhere else.
    qualities: [75, 85],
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
