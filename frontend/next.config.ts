import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/services/enterprise-mobility-applications",
        destination: "/services/enterprise-data-collection",
        permanent: true
      }
    ];
  }
};

export default nextConfig;
