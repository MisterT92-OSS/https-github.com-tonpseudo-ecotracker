import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configuration pour le build statique (optionnel, pour export)
  // output: 'export',
  
  // Configuration images (nécessaire pour OCR)
  images: {
    unoptimized: true,
  },
  
  // Headers CORS pour API
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET,DELETE,PATCH,POST,PUT" },
          { key: "Access-Control-Allow-Headers", value: "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version" },
        ]
      }
    ]
  }
};

export default nextConfig;
