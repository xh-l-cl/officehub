import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingIncludes: {
    "/api/*": ["./node_modules/@prisma/adapter-pg/**/*"],
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
