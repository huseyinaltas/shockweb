/** @type {import('next').NextConfig} */
const nextConfig = {
  // Live Room listener page. It lives on Firebase Hosting (product-shock.web.app,
  // public/j/index.html) and uses Hosting's reserved /__/firebase/* SDK + config
  // URLs, so shockdictionary.com forwards both paths there. The address bar keeps
  // shockdictionary.com/j/CODE, which is what the QR codes point to.
  async rewrites() {
    return [
      { source: '/j', destination: 'https://product-shock.web.app/j' },
      { source: '/j/:code*', destination: 'https://product-shock.web.app/j/:code*' },
      {
        source: '/__/firebase/:path*',
        destination: 'https://product-shock.web.app/__/firebase/:path*',
      },
    ];
  },
};

export default nextConfig;
