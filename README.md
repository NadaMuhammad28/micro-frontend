# Module Federation with Next.js (Host + Remote)

This repository demonstrates **Module Federation** using **Next.js** via  
`@module-federation/nextjs-mf`.

The goal is to allow a **Host application** to dynamically load pages/components from a **Remote application** at runtime — without rebuilding the host.

---

## What is Module Federation?

Module Federation is a Webpack feature that allows multiple applications to:

- Be deployed independently
- Share code at runtime
- Load remote components/pages dynamically

In this setup:
- **Remote app** exposes an `AboutUs` page
- **Host app** consumes that page at runtime
- Both apps are built and deployed separately

This is the foundation of **micro-frontends**.

---

## Repository Structure

/
├── host/ → Next.js host application 
├── remote/ → Next.js remote application
└── README.md


---

## Remote Application (`remote-team`)

### Purpose

The remote app **owns features/pages** and exposes them so other apps can consume them.

In this example, it exposes:
- `AboutUs` page (`./src/views/AboutUs.tsx`)

---

### Remote Next.js Configuration

```ts
import { NextFederationPlugin } from '@module-federation/nextjs-mf';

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
        shared: {},
      })
    );

    return config;
  },
};

export default nextConfig;
Key Points (Remote)
name: 'remote-team'
Global identifier used by the host to reference this app.

filename
Generates remoteEntry.js for:

ssr → server bundle

chunks → browser bundle

This is mandatory for Next.js because SSR and client builds are separate.

exposes
Makes AboutUs available to other apps.

Import path from the host:

Copy code
remoteTeam/AboutUs
No SSR assumption
Exposed components are intended to be rendered client-side in the host.
This avoids hydration and routing issues and is considered best practice.

Host Application (app-host)
Purpose
The host app:

Defines routing

Loads remote components dynamically

Orchestrates one or more remote applications

Host Next.js Configuration
ts
Copy code
import { NextFederationPlugin } from '@module-federation/nextjs-mf';

const remoteAppOrigin = process.env.NEXT_PUBLIC_REMOTE_APP_URL;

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
Key Points (Host)
Remote Registration
ts
Copy code
remoteTeam: `remote-team@${remoteAppOrigin}/_next/static/${location}/remoteEntry.js`
Connects the host to the remote app at runtime

Dynamically switches between:

ssr bundle on the server

chunks bundle in the browser

This split is required for Next.js Module Federation to work correctly.

Image Rewrites
ts
Copy code
async rewrites() {
  return [
    {
      source: '/images/:path*',
      destination: `${REMOTE_APP_URL}/images/:path*`,
    },
  ];
}
Why this exists:

The remote app serves images from its own /public/images

When rendering remote components inside the host, image URLs would otherwise break

Rewrites proxy image requests from host → remote

This is the correct and recommended solution.

How Host and Remote Work Together
The remote app builds and exposes AboutUs

The remote deploys and serves remoteEntry.js

The host app loads remoteEntry.js at runtime

The host imports remoteTeam/AboutUs

The page renders inside the host application

Images and static assets resolve via rewrites

No host rebuild is required when the remote changes.

Best Practices Applied
No SSR for federated views

Separate server and client bundles

Runtime integration (not build-time coupling)

Explicit asset handling via rewrites

Clear ownership boundaries between applications

When to Use This Architecture
Use Module Federation when:

Teams deploy independently

Features are owned by different domains

You need runtime composition of applications

Avoid it for:

Small apps

Simple shared UI libraries

Tightly coupled codebases









