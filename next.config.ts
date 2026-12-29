import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Built to plain files in out/, which nginx serves: no Node process per site.
  output: "export",
  images: { unoptimized: true },
  // Pin the project root so a lockfile in a parent folder is not mistaken for it.
  turbopack: { root: __dirname },
};

export default nextConfig;
