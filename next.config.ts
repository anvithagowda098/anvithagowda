/** @type {import('next').NextConfig} */
const nextConfig = {
  // Both pages are plain files in public/.
  async rewrites() {
    return [
      { source: "/", destination: "/index.html" },
      { source: "/work", destination: "/work.html" },
    ];
  },
};

export default nextConfig;
