import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a phone on the same Wi-Fi use the dev server (e.g. to upload photos via /admin).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  // The site is database-driven and personalised (language cookie, member
  // session), so every page renders per request. Cache Components is off to
  // keep that model simple and predictable.
  experimental: {
    serverActions: {
      // Allows document uploads up to ~20 MB through server actions.
      bodySizeLimit: "22mb",
      // Temporary public link through Cloudflare Tunnel.
      allowedOrigins: ["*.trycloudflare.com"],
    },
  },
  // Old addresses from earlier versions keep working.
  async redirects() {
    return [
      { source: "/projects", destination: "/activities", permanent: true },
      { source: "/projects/:id", destination: "/activities/:id", permanent: true },
      { source: "/areas/:slug", destination: "/programs/:slug", permanent: true },
      { source: "/en/projects", destination: "/en/activities", permanent: true },
      { source: "/en/projects/:id", destination: "/en/activities/:id", permanent: true },
      { source: "/en/areas/:slug", destination: "/en/programs/:slug", permanent: true },
    ];
  },
  poweredByHeader: false,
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
