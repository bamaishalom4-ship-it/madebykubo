/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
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
