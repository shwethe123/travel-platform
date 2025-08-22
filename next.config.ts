// next.config.mjs

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep only the essential configurations
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;