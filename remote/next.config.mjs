import { NextFederationPlugin } from '@module-federation/nextjs-mf';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  distDir: 'build',

  typescript: {
    ignoreBuildErrors: true,
  },

  webpack(config, options) {
    const { isServer } = options;

    config.plugins.push(
      new NextFederationPlugin({
        name: 'remote-team',
        filename: `static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
        exposes: {
          './AboutUs': './src/views/AboutUs.tsx',
        },
        shared: {
          // ...options.webpack.dependencies,
          // react: {
          //   singleton: true,
          //   requiredVersion: options.webpack.dependencies.react,
          // },
          // 'react-dom': {
          //   singleton: true,
          //   requiredVersion: options.webpack.dependencies['react-dom'],
          // },
        },
      })
    );
    return config;
  },
};

export default nextConfig;
