/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Don't fail Vercel builds on lint warnings.
    ignoreDuringBuilds: true,
  },
  experimental: {
    // Next 14 caches visited pages in the browser for ~30s. That made a year you
    // just edited show stale data when you navigated away and back. 0 = always refetch.
    staleTimes: { dynamic: 0 },
  },
};

module.exports = nextConfig;
