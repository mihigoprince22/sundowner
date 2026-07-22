import type { NextConfig } from "next";

/** Allow next/image to optimize images served from Supabase Storage. */
function supabaseRemotePattern() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return [];
  try {
    const { hostname } = new URL(url);
    return [
      {
        protocol: "https" as const,
        hostname,
        pathname: "/storage/v1/object/public/**",
      },
    ];
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  images: {
    // The gallery/event placeholders are our own local SVGs. Served with a
    // strict CSP + sandbox; harmless to keep once real photos replace them.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: supabaseRemotePattern(),
  },
};

export default nextConfig;
