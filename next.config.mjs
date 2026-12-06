/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF where the browser supports it (smallest), WebP otherwise
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
