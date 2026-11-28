import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [{ source: "/structure", destination: "/organization/structure", permanent: true }];
  },
};
export default nextConfig;
