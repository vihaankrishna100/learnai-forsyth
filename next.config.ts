import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The built-in MCP logger writes to .next on every dev request. OneDrive can
    // reject those synchronous writes, and this project has no MCP client config.
    mcpServer: false,
  },
};

export default nextConfig;
