import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Las imágenes ya se sirven optimizadas en WebP desde /public.
  images: { unoptimized: true },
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
