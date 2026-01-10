import { NextFederationPlugin } from '@module-federation/nextjs-mf';

const remoteAppOrigin = process.env.NEXT_PUBLIC_REMOTE_APP_URL;
const remoteAppVersion = process.env.REMOTE_APP_VERSION;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const remoteAppUrl = `${remoteAppOrigin}/${remoteAppVersion}`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  async rewrites() {
    return [
      {
        source: '/images/:path*',
        destination: `${process.env.NEXT_PUBLIC_REMOTE_APP_URL}/images/:path*`,
      },
    ];
  },
  /**
   * @param {import('next/dist/server/config-shared').NextJsWebpackConfig} config
   * @param {import('next/dist/server/config-shared').WebpackConfigContext} options
   * @returns
   */
  webpack(config, options) {
    const { isServer } = options;
    const location = isServer ? 'ssr' : 'chunks';
    config.plugins.push(
      new NextFederationPlugin({
        name: 'app-host',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {},
        remotes: {
          remoteTeam: `remote-team@${remoteAppOrigin}/_next/static/${location}/remoteEntry.js`,
        },
        shared: {},
      })
    );

    return config;
  },
};

export default nextConfig;
