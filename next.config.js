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
      {
        source: "/whatsapp-automation-nigeria",
        destination: "/services#whatsapp",
        permanent: true,
      },
      {
        source: "/notion-setup",
        destination: "/services#notion",
        permanent: true,
      },
      {
        source: "/cybersecurity-check-abuja",
        destination: "/services#cybersecurity",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
