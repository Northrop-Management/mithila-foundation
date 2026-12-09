
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/mithila-heritage/homepage/madhubani-art",
        destination: "/mithila-heritage",
        permanent: true,
      },
      {
        source: "/mithila-heritage/homepage/festivals-traditions",
        destination: "/mithila-heritage",
        permanent: true,
      },
      {
        source: "/mithila-heritage/homepage/folk-music-literature",
        destination: "/mithila-heritage",
        permanent: true,
      },
      {
        source: "/mithila-heritage/crafts-local-heritage",
        destination: "/mithila-heritage",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
