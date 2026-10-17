import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @ts-ignore - Next.js valid config property for local network access
  allowedDevOrigins: ["192.168.1.7"],
  async redirects() {
    return [
      {
        source: "/case-studies/:slug",
        destination: "/case-study/:slug",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/#about",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
