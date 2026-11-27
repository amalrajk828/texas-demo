import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = process.cwd();
const PARTNERS_TS_PATH = path.join(ROOT, "lib", "partners.ts");
const OUTPUT_JSON_PATH = path.join(ROOT, "lib", "partner-colors.json");

function parsePartnersFromTs(source) {
  const results = [];
  const blockRegex = /\{\s*slug:\s*"([^"]+)"[\s\S]*?name:\s*"([^"]+)"[\s\S]*?logo:\s*"([^"]+)"[\s\S]*?(?:bgOverride:\s*"([^"]+)")?[\s\S]*?\}/g;
  // Extract array bodies for PARTNERS and STRATEGIC_PARTNERS cleanly
  const partnersSection = source.slice(
    source.indexOf("export const PARTNERS"),
    source.indexOf("export function getAllPartnerSlugs")
  );
  // Match individual partner object literals by slug boundary
  const entryParts = partnersSection.split(/(?=\{\s*\r?\n?\s*slug:\s*")/);
  for (const part of entryParts) {
    const slugMatch = part.match(/slug:\s*"([^"]+)"/);
    const nameMatch = part.match(/name:\s*"([^"]+)"/);
    const logoMatch = part.match(/logo:\s*"([^"]+)"/);
    const overrideMatch = part.match(/bgOverride:\s*"([^"]+)"/);
    if (slugMatch && nameMatch && logoMatch) {
      results.push({
        slug: slugMatch[1],
        name: nameMatch[1],
        logo: logoMatch[1],
        bgOverride: overrideMatch ? overrideMatch[1] : undefined,
      });
    }
  }
  return results;
}

function toHex(r, g, b) {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function median(sortedArr) {
  const mid = Math.floor(sortedArr.length / 2);
  if (sortedArr.length % 2 === 0) {
    return Math.round((sortedArr[mid - 1] + sortedArr[mid]) / 2);
  }
  return sortedArr[mid];
}

function percentile(sortedArr, p) {
  if (sortedArr.length === 0) return 0;
  const idx = Math.min(sortedArr.length - 1, Math.floor((sortedArr.length - 1) * p));
  return sortedArr[idx];
}

async function analyzeLogoEdgeColor(logoWebPath) {
  const filePath = path.join(ROOT, "public", logoWebPath.replace(/^\//, ""));
  if (!fs.existsSync(filePath)) {
    return { bg: "#FFFFFF", fallback: true, reason: "missing-file", spread: 0 };
  }

  const { data, info } = await sharp(filePath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const inset = Math.min(2, Math.max(0, Math.floor(Math.min(width, height) / 8)));
  const minX = inset;
  const maxX = Math.max(minX, width - 1 - inset);
  const minY = inset;
  const maxY = Math.max(minY, height - 1 - inset);

  const pixels = [];
  const pushPixel = (x, y) => {
    const idx = (y * width + x) * channels;
    pixels.push({
      r: data[idx],
      g: data[idx + 1],
      b: data[idx + 2],
      a: data[idx + 3],
    });
  };

  // Sample all 4 outer borders (~2px inset, plus outer rim to catch hairlines)
  for (let x = minX; x <= maxX; x++) {
    pushPixel(x, minY);
    if (maxY !== minY) pushPixel(x, maxY);
  }
  for (let y = minY + 1; y < maxY; y++) {
    pushPixel(minX, y);
    if (maxX !== minX) pushPixel(maxX, y);
  }

  // Check alpha transparency along the edge
  const transparentCount = pixels.filter((p) => p.a < 250).length;
  const transparentRatio = transparentCount / Math.max(1, pixels.length);
  if (transparentRatio > 0.05) {
    return {
      bg: "#FFFFFF",
      fallback: false,
      reason: "transparent-edge",
      spread: 0,
    };
  }

  const opaque = pixels.filter((p) => p.a >= 250);
  const rs = opaque.map((p) => p.r).sort((a, b) => a - b);
  const gs = opaque.map((p) => p.g).sort((a, b) => a - b);
  const bs = opaque.map((p) => p.b).sort((a, b) => a - b);

  const mr = median(rs);
  const mg = median(gs);
  const mb = median(bs);

  // Robust spread metrics: IQR & 90th percentile max-channel deviation from median
  const rIqr = percentile(rs, 0.9) - percentile(rs, 0.1);
  const gIqr = percentile(gs, 0.9) - percentile(gs, 0.1);
  const bIqr = percentile(bs, 0.9) - percentile(bs, 0.1);
  const spreadP90 = Math.max(rIqr, gIqr, bIqr);

  // Near-white JPEG/PNG compression normalization: avoid off-white dingy #FEFEFE seams on clean white logos
  const isNearWhite = mr >= 250 && mg >= 250 && mb >= 250;
  const isNearBlack = mr <= 6 && mg <= 6 && mb <= 6;

  // Threshold: if 10th-90th percentile channel spread > 28, edge is a gradient/photo/non-uniform border
  if (spreadP90 > 28) {
    return {
      bg: "#FFFFFF",
      fallback: true,
      reason: `high-edge-spread(${spreadP90})`,
      detectedMedian: toHex(mr, mg, mb),
      spread: spreadP90,
    };
  }

  const finalHex = isNearWhite ? "#FFFFFF" : isNearBlack ? "#000000" : toHex(mr, mg, mb);
  return {
    bg: finalHex,
    fallback: false,
    reason: "edge-median",
    spread: spreadP90,
  };
}

async function main() {
  const tsSrc = fs.readFileSync(PARTNERS_TS_PATH, "utf8");
  const partners = parsePartnersFromTs(tsSrc);

  // Preserve manual overrides if previously saved in partner-colors.json
  let existing = {};
  if (fs.existsSync(OUTPUT_JSON_PATH)) {
    try {
      existing = JSON.parse(fs.readFileSync(OUTPUT_JSON_PATH, "utf8"));
    } catch {}
  }

  const out = {};
  console.log("\nPartner Logo Background Colors:");
  console.log("--------------------------------------------------------------------------");
  for (const p of partners) {
    const info = await analyzeLogoEdgeColor(p.logo);
    const manualOverride = p.bgOverride || existing[p.slug]?.bgOverride;
    out[p.slug] = {
      name: p.name,
      logo: p.logo,
      bg: info.bg,
      fallback: info.fallback,
      spread: info.spread,
      reason: info.reason,
      ...(info.detectedMedian ? { detectedMedian: info.detectedMedian } : {}),
      ...(manualOverride ? { bgOverride: manualOverride } : {}),
    };
    const effective = manualOverride || info.bg;
    console.log(
      `${p.name.padEnd(24)} | ${p.logo.padEnd(28)} | bg=${info.bg} | eff=${effective} | spread=${String(info.spread).padStart(3)} | fallback=${info.fallback} (${info.reason})`
    );
  }
  console.log("--------------------------------------------------------------------------\n");

  fs.writeFileSync(OUTPUT_JSON_PATH, JSON.stringify(out, null, 2) + "\n", "utf8");
  console.log(`Wrote ${Object.keys(out).length} entries to ${path.relative(ROOT, OUTPUT_JSON_PATH)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
