import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray package-lock.json higher up confuses root detection.
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      // French or Arabic browsers land on the French version, everyone else on English.
      { source: "/", has: [{ type: "header", key: "accept-language", value: "(fr|ar).*" }], destination: "/fr", permanent: false },
      { source: "/", destination: "/en", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
};

export default nextConfig;
