/** @type {import('next').NextConfig} */

const path = require('path')

const nextConfig = {
  images: {
    domains: ['api.goodwin-tales.com', '531309.selcdn.ru', 'fra.cloud.appwrite.io'],
  },
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
  },
  poweredByHeader: false,
  webpack(config, options) {
    config.module.rules.push({
      test: /\.(mp3)$/,
      use: {
        loader: 'file-loader',
        options: {
          publicPath: '/_next/static/sounds/',
          outputPath: 'static/sounds/',
          name: '[name].[ext]',
          esModule: false,
        },
      },
    });
    return config;
  },
}

module.exports = nextConfig
