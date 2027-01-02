import type { NextConfig } from "next";

// Sama dengan SITE.url di src/lib/constants.ts. Dibaca saat build, jadi harus sudah terisi saat itu.
const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // www.[domain] ke domain utama dengan path yang sama. Nilai host dibaca sebagai regex.
      {
        source: "/:path*",
        has: [{ type: "host", value: `www\\.${siteUrl.hostname.replaceAll(".", "\\.")}` }],
        destination: `${siteUrl.origin}/:path*`,
        permanent: true,
      },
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
