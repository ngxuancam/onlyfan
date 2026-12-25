import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Every route prerenders, so the build is plain files in out/, served by Cloudflare Workers Static Assets.
  output: "export",
};

export default nextConfig;
