import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/HKSGarage', // Pour le repo github.com/Lepoisson300/HKSGarage
  images: {
    unoptimized: true, // Requis pour GitHub Pages avec export statique
  },
};

export default nextConfig;
