import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Keep the project's reviewed AGENTS.md unchanged on development startup.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
