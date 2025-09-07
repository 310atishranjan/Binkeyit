import path from "path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      "react-router-dom": path.resolve("./src/utils/nextRouterAdapter.js"),
    };
    return config;
  },
};

export default nextConfig;

