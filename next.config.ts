
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Configuración general */
  cacheComponents: false,
  partialPrefetching: false,

  // Ocultar el indicador visual de Next.js
  devIndicators: false,

  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
