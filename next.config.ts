import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @ts-ignore - Next.js valid config property for local network access
  allowedDevOrigins: ["192.168.1.7"],
};

export default nextConfig;
