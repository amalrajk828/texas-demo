"use client";

import React from "react";
import type { Product } from "@/lib/products";
import ProductCard, { CARD_TINT_PALETTE, type CardTint } from "./ProductCard";

export { CARD_TINT_PALETTE, type CardTint };

const PRODUCT_RADIAL_TINTS: Record<string, string> = {
  "helical-tzn": "#f3f3f3",
  "fh83-neo": "#ffffff",
  "heliflu-cta": "#fefefe",
  "minisonic": "#ffffff",
  "uf-801p": "#080a0a",
  "minisonic-ii-portable": "#080a0a",
  "uf-811": "#fefefe",
  "uf-821": "#ffffff",
  "uf-831": "#ffffff",
  "uf-841": "#fefefe",
};

export interface LiquidProductCardProps {
  product: Product;
  index?: number;
  isVisible?: boolean;
  className?: string;
  variant?: "default" | "cutout";
}

/**
 * Mountain Card wrapper for Products catalog entries (`lib/products.ts`).
 * Reuses the shared `ProductCard` component in cutout mode.
 */
export default function LiquidProductCard({
  product,
  index = 0,
  isVisible = true,
  className = "",
}: LiquidProductCardProps) {
  const label = product.label || product.name;

  // Fallback statement: first sentence of description with no bold words
  const fallbackStatement = product.description
    ? product.description.replace(/^["']/, "").split(".")[0].trim() + "."
    : "";
  const statement = product.statement || fallbackStatement;

  const tint =
    product.tint || CARD_TINT_PALETTE[index % CARD_TINT_PALETTE.length];
  const imageSrc =
    product.image || product.heroImage || "/placeholder.png";
  const href = `/portfolio/${product.slug}/`;
  const radialColor = PRODUCT_RADIAL_TINTS[product.slug] || "#ffffff";
  const dataTags = [product.brand || product.tag, product.series, product.category]
    .filter(Boolean)
    .join("|");

  return (
    <ProductCard
      variant="cutout"
      href={href}
      title={product.name}
      label={label}
      imageSrc={imageSrc}
      imageAlt={product.name}
      statementHtml={statement}
      index={index}
      isVisible={isVisible}
      tint={tint}
      radialColor={radialColor}
      dataTags={dataTags}
      className={className}
    />
  );
}

// Re-export alias for MountainProductCard
export const MountainProductCard = LiquidProductCard;
