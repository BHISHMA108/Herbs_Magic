module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'herbs-magic-website.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 's3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'herbs-magic-testing.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.imgur.com', // Add imgur.com domain
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'imgur.com', // Add imgur.com domain
        port: '',
        pathname: '/**',
      },
    ],
  },
  async rewrites() {
    const isProduction = process.env.NODE_ENV === 'production';
    const BASE_URL = isProduction ? 'http://62.72.12.185:5000/' : 'http://127.0.0.1:5000/';
    return [
      {
        source: '/api/:path*',
        destination: `${BASE_URL}api/:path*`, // Proxy to Backend
      },
    ];
  },
};