/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export for Azure Static Web Apps
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    // App Router is enabled by presence of /app
  }
};

export default nextConfig;

