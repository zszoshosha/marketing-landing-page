import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the demo lean: no image optimization pipeline is needed because
  // the page ships zero raster images (pure CSS/SVG decoration only).
  reactStrictMode: true,
};

export default nextConfig;
