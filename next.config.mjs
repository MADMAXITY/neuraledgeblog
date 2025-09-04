/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['@mui/material', '@mui/icons-material']
  },
  images: {
    remotePatterns: [],
  },
}

export default nextConfig 