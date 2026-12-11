/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/bonyan',
  assetPrefix: '/bonyan',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;
