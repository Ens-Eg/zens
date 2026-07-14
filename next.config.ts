import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable Strict Mode so GSAP/template scripts that bind on DOMContentLoaded
  // aren't torn down and re-mounted during development.
  reactStrictMode: false,
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
