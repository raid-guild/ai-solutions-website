/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: "/:path*", has: [{ type: "host", value: "raidguild.ai" }], destination: "https://ai.raidguild.org/:path*", permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "portal.raidguild.org",
      },
    ],
  },
};

export default nextConfig;
