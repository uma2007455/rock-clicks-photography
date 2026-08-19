
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: true
  },
  images: {
    domains: [],
    deviceSizes: [640, 768, 1024, 1280, 1600],
  }
};

export default nextConfig;
