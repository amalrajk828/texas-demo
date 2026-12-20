import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.1.2",
    "192.168.1.2:3000",
    "localhost",
    "localhost:3000",
    "127.0.0.1",
    "127.0.0.1:3000",
  ],
  outputFileTracingRoot: __dirname,
  trailingSlash: true,
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  webpack(config, { dev }) {
    if (dev && config.output) {
      config.output.chunkLoadTimeout = 300000;
    }
    return config;
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "texastechserv.com", pathname: "/wp-content/**" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    formats: ["image/avif", "image/webp"],
    qualities: [40, 50, 60, 75, 80, 85, 90, 100],
  },
  async redirects() {
    return [
      // Nested product URLs → /portfolio/[slug]
      // Use :slug+ NOT :slug* so listing pages are NOT caught
      { source: '/products/sensors/:slug+',                destination: '/portfolio/:slug', permanent: true },
      { source: '/products/plc/:slug+',                    destination: '/portfolio/:slug', permanent: true },
      { source: '/products/iconics/:slug+',                destination: '/portfolio/:slug', permanent: true },
      { source: '/products/got/:slug+',                    destination: '/portfolio/:slug', permanent: true },
      { source: '/products/frequency-inverter-vfd/:slug+', destination: '/portfolio/:slug', permanent: true },
      { source: '/products/acservos/:slug+',               destination: '/portfolio/:slug', permanent: true },

      // Typo, misleading-slug, duplicate, and merged legacy product redirects
      { source: '/portfolio/miniosonic-ii',                      destination: '/portfolio/minisonic-ii/', permanent: true },
      { source: '/portfolio/dusthunder-t100',                    destination: '/portfolio/dusthunter-t100/', permanent: true },
      { source: '/portfolio/pressure-sensors-2',                 destination: '/portfolio/flow-sensors/', permanent: true },
      { source: '/portfolio/industrial-consoles',                destination: '/products/control-room-interior-and-console/', permanent: true },
      { source: '/portfolio/cems-solutions',                     destination: '/portfolio/cems/', permanent: true },
      { source: '/portfolio/ultrasonic-liquid-flow-meter',       destination: '/portfolio/fh-sonic/', permanent: true },
      { source: '/portfolio/ultrasonic-gas-flow-meter',          destination: '/products/flow-meters/gas-flow-meters/', permanent: true },
      { source: '/portfolio/helical-turbine-meter',              destination: '/portfolio/helical-tzn/', permanent: true },
      { source: '/portfolio/flare-meter',                        destination: '/products/flow-meters/flare-meters/', permanent: true },
      { source: '/portfolio/custody-transfer-gas-flow-meter',    destination: '/products/flow-meters/gas-flow-meters/', permanent: true },
      { source: '/portfolio/non-custody-transfer-gas-flow-meter', destination: '/products/flow-meters/gas-flow-meters/', permanent: true },
      { source: '/portfolio/clamp-on-meter',                     destination: '/portfolio/minisonic-ii/', permanent: true },
      { source: '/portfolio/extractive-gas-analyzers',           destination: '/products/analyzers/gas-analyzers/', permanent: true },
      { source: '/portfolio/dust-analyzer',                      destination: '/products/analyzers/dust-analyzers/', permanent: true },

      // Consolidated duplicate -2 service routes → canonical slugs
      { source: '/service/air-permeability-test-2',              destination: '/service/air-permeability-test/', permanent: true },
      { source: '/service/corrosion-control-services-2',         destination: '/service/corrosion-control-services/', permanent: true },
      { source: '/service/heat-treatment-services-2',            destination: '/service/heat-treatment-services/', permanent: true },
      { source: '/service/hose-test-2',                          destination: '/service/hose-test/', permanent: true },
      { source: '/service/lifting-equipment-inspection-2',       destination: '/service/lifting-equipment-inspection/', permanent: true },
      { source: '/service/metallurgical-services-2',             destination: '/service/metallurgical-services/', permanent: true },
      { source: '/service/torque-tightening-bolt-tensioning-2',  destination: '/service/torque-tightening-bolt-tensioning/', permanent: true },
      { source: '/service/water-penetration-test-2',             destination: '/service/water-penetration-test/', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        source: "/homevideos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|ico|gif|mp4|pdf|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000",
          },
        ],
      },
      {
        source: "/blog/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000",
          },
        ],
      },
      {
        source: "/products/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000",
          },
        ],
      },
      {
        source: "/industries/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000",
          },
        ],
      },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000",
          },
        ],
      },
      {
        source: "/logos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
