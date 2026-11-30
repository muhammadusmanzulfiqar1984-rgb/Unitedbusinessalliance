import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Leader photos uploaded through the admin panel live in Vercel Blob.
  images: { remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }] },
  // Photo uploads go through a server action (5 MB limit enforced in the action).
  experimental: { serverActions: { bodySizeLimit: "6mb" } },
  async redirects() {
    return [
      { source: "/structure", destination: "/organization/structure", permanent: true },
      { source: "/fpcci", destination: "/elections", permanent: true },
      // Bare domain → www (single canonical address).
      { source: "/:path*", has: [{ type: "host", value: "uba.org.pk" }], destination: "https://www.uba.org.pk/:path*", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/admin/:path*", headers: [{ key: "X-Frame-Options", value: "DENY" }, { key: "Referrer-Policy", value: "no-referrer" }, { key: "Cache-Control", value: "no-store" }] }];
  },
};

export default nextConfig;
