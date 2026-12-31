/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ignore ESLint errors during build to prevent failures
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: ['res.cloudinary.com'],
  },
}

module.exports = nextConfig