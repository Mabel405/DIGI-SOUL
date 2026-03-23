import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',  // permite cualquier dominio temporalmente
      }
    ]
  }
};

export default nextConfig;