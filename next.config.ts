import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Addresses from the previous site that are still in the wild.
  async redirects() {
    return [
      { source: "/cv", destination: "/assets/Kalp_CV.pdf", permanent: false },
      { source: "/teaching", destination: "https://kalpshah18.github.io/teaching/", permanent: false },
      // Same sub-paths there, so old slide and practice sheet links still land on the right file.
      { source: "/teaching/:path+", destination: "https://kalpshah18.github.io/teaching/:path+", permanent: false },
    ];
  },
  // The transcript is shared by link, not through search results.
  async headers() {
    return [{ source: "/assets/Transcript.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
};

export default nextConfig;
