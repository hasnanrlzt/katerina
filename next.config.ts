import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
  rules: {
    "*.svg": {
      loaders: ["@svgr/webpack"],
      as: "*.js",
    },
  },
},
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "43.157.202.56",
        port: "3002",
      },
    ],
    dangerouslyAllowLocalIP: true,
  },

  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });

    return config;
  },
};

export default nextConfig;