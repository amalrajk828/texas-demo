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

      // Legacy /services_group/ URLs → canonical service & filter routes
      { source: '/services_group/services/flow-measurement-solutions',                                       destination: '/services/#flow-measurement-calibration', permanent: true },
      { source: '/services_group/services/industrial-automation',                                            destination: '/services/#automation-engineering', permanent: true },
      { source: '/services_group/services/inspection-testing/exterior-windows-doors-curtain-wall-testing',   destination: '/service/exterior-windows-doors-curtain-wall-testing/', permanent: true },
      { source: '/services_group/services/inspection-testing/mechanical-testing',                            destination: '/service/mechanical-testing/', permanent: true },
      { source: '/services_group/services/inspection-testing/non-destructive-testing-ndt',                   destination: '/service/non-destructive-testing-ndt/', permanent: true },
      { source: '/services_group/services/inspection-testing/specialized-inspection-services/:path*',        destination: '/services/#inspection-testing', permanent: true },
      { source: '/services_group/services/inspection-testing/:path*',                                        destination: '/services/#inspection-testing', permanent: true },
      { source: '/services_group/:path*',                                                                    destination: '/services/', permanent: true },

      // Legacy /portfolio_group/ URLs → canonical industry & product routes
      { source: '/portfolio_group/industries/:slug',                     destination: '/industries/:slug/', permanent: true },
      { source: '/portfolio_group/acservos',                             destination: '/products/acservos/', permanent: true },
      { source: '/portfolio_group/analyzers',                            destination: '/products/analyzers/', permanent: true },
      { source: '/portfolio_group/cems',                                 destination: '/products/analyzers/cems/', permanent: true },
      { source: '/portfolio_group/control-room-interior-and-console',    destination: '/products/control-room-interior-and-console/', permanent: true },
      { source: '/portfolio_group/custody-metering-solutions',           destination: '/products/custody-metering-solutions/', permanent: true },
      { source: '/portfolio_group/dust-analyzer',                        destination: '/products/analyzers/dust-analyzers/', permanent: true },
      { source: '/portfolio_group/field-instruments',                    destination: '/products/field-instruments/', permanent: true },
      { source: '/portfolio_group/flow-meters',                          destination: '/products/flow-meters/', permanent: true },
      { source: '/portfolio_group/flare-meters',                         destination: '/products/flow-meters/flare-meters/', permanent: true },
      { source: '/portfolio_group/gas-analyzers',                        destination: '/products/analyzers/gas-analyzers/', permanent: true },
      { source: '/portfolio_group/gas-flow-meters',                      destination: '/products/flow-meters/gas-flow-meters/', permanent: true },
      { source: '/portfolio_group/got',                                  destination: '/products/got/', permanent: true },
      { source: '/portfolio_group/iconics',                              destination: '/products/iconics/', permanent: true },
      { source: '/portfolio_group/industrial-automation',                destination: '/products/industrial-automation/', permanent: true },
      { source: '/portfolio_group/liquid-flow-meters',                   destination: '/products/flow-meters/liquid-flow-meters/', permanent: true },
      { source: '/portfolio_group/plc',                                  destination: '/products/plc/', permanent: true },
      { source: '/portfolio_group/provers',                              destination: '/products/provers/', permanent: true },
      { source: '/portfolio_group/sampling-systems',                     destination: '/products/sampling-systems/', permanent: true },
      { source: '/portfolio_group/sensors',                              destination: '/products/sensors/', permanent: true },
      { source: '/portfolio_group/frequency-inverter-vfd',               destination: '/products/frequency-inverter-vfd/', permanent: true },
      { source: '/portfolio_group/:path*',                               destination: '/products/', permanent: true },

      // Stale internal / blog article / footer slug redirects → canonical live pages
      { source: '/products/flow-meters/custody-transfer-flow-meters',    destination: '/products/custody-metering-solutions/', permanent: true },
      { source: '/industries/power-plants',                              destination: '/industries/power-plant/', permanent: true },
      { source: '/service/cems-solutions',                               destination: '/solutions/cems/', permanent: true },
      { source: '/service/validation-uncertainty-calculations',          destination: '/service/validation-and-uncertainty-calculations/', permanent: true },
      { source: '/service/audits-specialized-consultancy',               destination: '/service/audits-and-specialized-consultancy/', permanent: true },
      { source: '/service/commissioning-after-sales-support',            destination: '/service/commissioning-and-start-up-support/', permanent: true },
      { source: '/service/repair-upgrades-helical-flow-meters',          destination: '/service/repair-upgrades-for-helical-flow-meters/', permanent: true },
      { source: '/service/plc-scada-automation',                         destination: '/service/plc-programming/', permanent: true },
      { source: '/service/plc-scada-programming',                        destination: '/service/plc-programming/', permanent: true },
      { source: '/service/vfd-electrical-instrumentation',               destination: '/service/electrical-instrumentation-works/', permanent: true },
      { source: '/service/control-room-design',                          destination: '/service/ergonomic-study-iso-11064/', permanent: true },
      { source: '/service/liquid-penetrant-inspection-pt',               destination: '/service/non-destructive-testing-ndt/', permanent: true },
      { source: '/service/inspection-testing/non-destructive-testing-ndt', destination: '/service/non-destructive-testing-ndt/', permanent: true },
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
