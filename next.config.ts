/** @type {import('next').NextConfig} */
const nextConfig = {
  // The blog is a plain page in public/. The portfolio lives at /work.
  async rewrites() {
    return [{ source: "/", destination: "/index.html" }];
  },
};

export default nextConfig;
