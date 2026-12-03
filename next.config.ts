import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // sitio 100% estático: `npm run build` genera /out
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
