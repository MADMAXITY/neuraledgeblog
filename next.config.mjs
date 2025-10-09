/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['@mui/material', '@mui/icons-material']
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'vojwoyttsqgjdetwldsd.supabase.co',
        pathname: '/storage/v1/object/public/blog-images/**',
      },
    ],
  },
}

export default nextConfig 
