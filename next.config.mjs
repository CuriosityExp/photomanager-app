/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000', // Port of your NestJS backend
        pathname: '/api/images/**', // Allow any image from this path
      },
      { 
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/api/thumbnail/**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["@mantine/core", "@mantine/hooks"],
  },
};

export default nextConfig;
