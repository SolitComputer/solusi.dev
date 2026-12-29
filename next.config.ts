import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/layanan", destination: "/#services", permanent: true },
      { source: "/portofolio", destination: "/#portfolio", permanent: true },
      { source: "/tentang", destination: "/#about", permanent: true },
      { source: "/kontak", destination: "/#contact", permanent: true },
    ];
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
