import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The design bundle lives in /project and is not part of the app build.
  eslint: { ignoreDuringBuilds: true },
  outputFileTracingExcludes: {
    "*": ["./project/**", "./chats/**"],
  },
};

export default nextConfig;
