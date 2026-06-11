import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/projects", destination: "/rental", permanent: true },
      { source: "/journal", destination: "/news", permanent: true },
      { source: "/journal/:slug", destination: "/news/:slug", permanent: true },
      { source: "/services/inviswise", destination: "/invisewise", permanent: true },
      { source: "/services/room-for-rent", destination: "/rental", permanent: true },
      { source: "/services/resale-service", destination: "/resale", permanent: true },
    ];
  },
};

export default nextConfig;
