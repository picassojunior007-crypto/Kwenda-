/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  i18n: {
    locales: ['en-US', 'fr', 'es'],
    defaultLocale: 'en-US',
  },
  images: {
    domains: ['example.com'], // replace with your image domains
  },
};

module.exports = nextConfig;