/**
 * Next.js Configuration
 * 
 * Configuration file for Next.js framework.
 * Currently using default settings, but can be extended for:
 * - Image optimization settings
 * - Environment variables
 * - Webpack customization
 * - Output settings
 * - Experimental features
 * 
 * @type {import('next').NextConfig}
 */
const isProd = process.env.NODE_ENV === 'production';
const nextConfig = {
  output: 'export',
  basePath: isProd ? '/coffee-shop-landing-page-1-pt' : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
