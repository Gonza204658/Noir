
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Configuración general */
  cacheComponents: false,
  partialPrefetching: false,

  // Ocultar el indicador visual de Next.js
  devIndicators: false,

  // Permitir conexiones de desarrollo desde el celular
  allowedDevOrigins: ["127.0.0.1", "localhost", "192.168.1.40"],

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
