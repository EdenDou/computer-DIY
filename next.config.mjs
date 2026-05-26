import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_DIST_DIR ?? (process.env.NODE_ENV === "production" ? ".next-build" : ".next"),
  outputFileTracingRoot: projectRoot,
  experimental: {
    optimizePackageImports: ["lucide-react"]
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.alias = {
        ...(config.resolve.alias ?? {}),
        react: resolve(projectRoot, "node_modules/react"),
        "react-dom": resolve(projectRoot, "node_modules/react-dom")
      };
    }

    return config;
  }
};

export default nextConfig;
