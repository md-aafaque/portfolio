import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WebP only: AVIF compresses a little better but encodes slowly on the first request,
  // which left large screenshots blank for first visitors.
  images: { formats: ["image/webp"] },
  poweredByHeader: false,
};

export default nextConfig;
