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
  transpilePackages: ["lucide-react"],
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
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
