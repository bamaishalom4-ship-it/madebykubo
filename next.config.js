/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "madebykubo.vercel.app",
          },
        ],
        destination: "https://www.madebykubo.com/:path*",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
