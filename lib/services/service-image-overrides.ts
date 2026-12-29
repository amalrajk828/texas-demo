/**
 * Reversible image overrides for the 43 Excel services:
 * - Hero visuals (`/service/[slug]/`): `public/images/texas-services/*.png` (1672x941 widescreen)
 * - Card & nav thumbnails (`/services/`, navbar dropdown, related cards):
 *   `public/images/texas-services-cards/*.png` (1254x1254 1:1 white-studio renders)
 *
 * Flip either toggle to `false` at any time to restore the previous photography.
 */
export const USE_TEXAS_SERVICE_IMAGES = true;
export const USE_TEXAS_SERVICE_CARD_THUMBNAILS = true;

const SLUG_TO_FILENAME: Record<string, string> = {
  "metering-control-system-integration": "01-metering-control-system-integration.png",
  "upgrade-of-metering-control-system": "02-metering-control-system-upgrade.png",
  "flow-computer-configuration": "03-flow-computer-configuration.png",
  "repair-upgrades-for-helical-flow-meters": "04-helical-flow-meter-repair-upgrades.png",
  "audits-and-specialized-consultancy": "05-metering-audits-consultancy.png",
  "validation-and-uncertainty-calculations": "06-validation-uncertainty-calculations.png",
  "on-site-meter-proving": "07-on-site-meter-proving-calibration.png",
  "metering-expert-services": "08-metering-expert-services.png",
  "flow-meter-calibration": "09-accredited-flow-meter-calibration.png",
  "real-conditions-calibration": "10-real-conditions-calibration.png",
  "master-meter-certification": "11-master-meter-certification.png",
  "prover-loop-calibration": "12-prover-loop-calibration.png",
  "meter-diagnostics-profiling": "13-meter-diagnostics-profiling.png",
  "meter-sizing-selection": "14-meter-sizing-technology-selection.png",
  "legal-metrology-consulting": "15-legal-metrology-consulting.png",
  "meter-overhaul-refurbishment": "16-meter-overhaul-refurbishment.png",
  "digital-certificates-test-reports": "17-digital-certificates-test-reports.png",
  "third-party-inspection": "18-third-party-inspection.png",
  "quality-consultancy": "19-quality-consultancy.png",
  "non-destructive-testing-ndt": "20-non-destructive-testing.png",
  "phased-array-ultrasonic-testing": "21-phased-array-ultrasonic-testing.png",
  "mechanical-testing": "22-mechanical-testing.png",
  "plant-automation": "23-control-system-design-implementation.png",
  "plc-programming": "24-plc-programming.png",
  "scada-hmi-development": "25-scada-integration-hmi-development.png",
  "custom-software-reporting": "26-custom-software-reporting.png",
  "system-software-upgrade": "27-legacy-system-scada-upgrades.png",
  "panel-building": "28-panel-building-system-integration.png",
  "new-installation-design-and-commissioning": "29-engineering-design.png",
  "electrical-instrumentation-works": "30-installation-supervision.png",
  "pre-commissioning-loop-checking": "31-pre-commissioning-loop-checking.png",
  "commissioning-and-start-up-support": "32-commissioning-start-up.png",
  "instrument-calibration": "33-instrument-calibration.png",
  "ergonomic-study-iso-11064": "34-ergonomic-study-iso-11064.png",
  "24-7-technical-support": "35-technical-support-24-7.png",
  "advanced-training": "36-training.png",
  "software-support-upgrades": "37-software-support-upgrades.png",
  "genuine-spare-parts": "38-genuine-spare-parts.png",
  "prover-drive-retrofit": "39-prover-drive-retrofit.png",
  "diaphragm-seal-filling": "40-diaphragm-seal-filling.png",
  "annual-maintenance-contracts": "41-annual-maintenance-contracts.png",
  "control-room-lifecycle-services": "42-control-room-lifecycle-services.png",
  "remote-monitoring": "43-remote-monitoring.png",
};

const HERO_FILENAME_OVERRIDES: Record<string, string> = {
  "repair-upgrades-for-helical-flow-meters": "04-helical-flow-meter-repair-upgrades-workshop.png",
  "flow-meter-calibration": "09-accredited-flow-meter-calibration-lab.png",
  "genuine-spare-parts": "38-genuine-spare-parts-kit.png",
};

const CARD_FILENAME_OVERRIDES: Record<string, string> = {
  "flow-meter-calibration": "09-accredited-flow-meter-calibration-lab.jpg",
};

function buildImageMap(
  baseDir: string,
  overrides: Record<string, string> = {}
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [slug, file] of Object.entries(SLUG_TO_FILENAME)) {
    out[slug] = `${baseDir}/${overrides[slug] || file}`;
  }
  return out;
}

export const TEXAS_SERVICE_IMAGE_BY_SLUG: Record<string, string> = buildImageMap(
  "/images/texas-services",
  HERO_FILENAME_OVERRIDES
);

export const TEXAS_SERVICE_CARD_IMAGE_BY_SLUG: Record<string, string> = buildImageMap(
  "/images/texas-services-cards",
  CARD_FILENAME_OVERRIDES
);

function extractSlug(slugOrHref: string): string {
  return slugOrHref.replace(/^\/service\//, "").replace(/\/+$/, "").trim();
}

export function resolveServiceHeroImage(slugOrHref: string, fallbackSrc: string): string {
  if (!USE_TEXAS_SERVICE_IMAGES) return fallbackSrc;
  const slug = extractSlug(slugOrHref);
  return TEXAS_SERVICE_IMAGE_BY_SLUG[slug] || fallbackSrc;
}

export function resolveServiceCardThumbnail(slugOrHref: string, fallbackSrc: string): string {
  if (!USE_TEXAS_SERVICE_CARD_THUMBNAILS) {
    return resolveServiceHeroImage(slugOrHref, fallbackSrc);
  }
  const slug = extractSlug(slugOrHref);
  return TEXAS_SERVICE_CARD_IMAGE_BY_SLUG[slug] || resolveServiceHeroImage(slugOrHref, fallbackSrc);
}

/** Backwards-compatible alias pointing to the detail hero resolver. */
export const resolveServiceImage = resolveServiceHeroImage;

export function isTexasServiceCoverImage(src?: string): boolean {
  return Boolean(src && src.startsWith("/images/texas-services/"));
}

export function isWhiteCutoutServiceCard(src?: string): boolean {
  return Boolean(
    src &&
      src.startsWith("/images/texas-services-cards/") &&
      !src.endsWith("-lab.jpg")
  );
}
