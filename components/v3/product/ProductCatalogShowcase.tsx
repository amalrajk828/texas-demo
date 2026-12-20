"use client";

import React from "react";
import type { Product } from "@/lib/products";
import "./ProductCatalogShowcase.css";
import SaaSCatalogExplorer from "./SaaSCatalogExplorer";

export interface ProductCatalogShowcaseProps {
  heroTitle: string;
  categoryPath?: string;
  products: Product[];
  standards?: string[];
}

export default function ProductCatalogShowcase({
  heroTitle,
  categoryPath = "",
  products,
  standards,
}: ProductCatalogShowcaseProps) {
  return (
    <SaaSCatalogExplorer
      heroTitle={heroTitle}
      categoryPath={categoryPath}
      products={products}
      standards={standards}
      variant="pcs"
    />
  );
}
