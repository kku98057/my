import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  basePath,
  ...(basePath && {
    output: "export" as const,
    trailingSlash: true,
    images: { unoptimized: true },
    // All UI routes use .tsx. The POST-only .ts route needs a Node server.
    pageExtensions: ["tsx", "jsx", "js"],
  }),
  devIndicators: false,
  poweredByHeader: false,
};
export default nextConfig;
