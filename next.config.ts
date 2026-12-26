import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // kalpshah.in/cv already exists in the wild, so keep that address working.
  async redirects() {
    return [{ source: "/cv", destination: "/assets/Kalp_CV.pdf", permanent: false }];
  },
  // The transcript is shared by link, not through search results.
  async headers() {
    return [{ source: "/assets/Transcript.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
};

export default nextConfig;
