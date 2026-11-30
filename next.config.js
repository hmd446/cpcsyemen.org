/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["cpcsyemen.org", "drive.google.com", "forms.gle"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
}

module.exports = nextConfig
