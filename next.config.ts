import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "places.googleapis.com",
      }
    ],
  },
  async redirects() {
    return [
      {
        source: "/treatments/herbal-medicines",
        destination: "/treatments",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
