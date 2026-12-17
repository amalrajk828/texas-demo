/** Shared OEM logo canvas classification helpers. */

const SOLID_COLORED_PARTNER_LOGOS = new Set([
  "/about/rockwin.jpg",
  "/about/pyrotech.jpg",
  "/about/texaflow.svg",
]);

/** Returns true when a partner logo has a dark/colored full-bleed background with white lettering. */
export function isSolidColoredPartnerLogo(logoPath: string): boolean {
  return SOLID_COLORED_PARTNER_LOGOS.has(logoPath);
}
