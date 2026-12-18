/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return ["raidguild.ai", "www.raidguild.ai"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: "https://ai.raidguild.org/:path*",
      permanent: true,
    }));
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
