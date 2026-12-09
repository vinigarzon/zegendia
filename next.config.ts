import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One 404 for the whole site (`app/global-not-found.tsx`): with a root layout per language
  // there is no single layout a regular `not-found.tsx` could live in.
  experimental: {
    globalNotFound: true
  },
  images: {
    unoptimized: true
  },
  output: "export",
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
};

export default nextConfig;
