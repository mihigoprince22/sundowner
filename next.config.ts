import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The gallery/event placeholders are our own local SVGs. Served with a
    // strict CSP + sandbox; harmless to keep once real photos replace them.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
