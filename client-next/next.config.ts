import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.jsdelivr.net' },
      { protocol: 'http', hostname: 'trangsakiaonline.com' },
      { protocol: 'https', hostname: 'trangsakiaonline.com' },
      { protocol: 'https', hostname: 'kimtuyen.blog' },
      { protocol: 'https', hostname: 'www.kimtuyen.blog' },
    ],
  },
};

export default nextConfig;
