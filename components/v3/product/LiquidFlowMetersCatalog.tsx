"use client";

import React from "react";
import type { Product } from "@/lib/products";
import "./LiquidFlowMetersCatalog.css";
import SaaSCatalogExplorer from "./SaaSCatalogExplorer";

export interface LiquidFlowMetersCatalogProps {
  heroTitle?: string;
  categoryPath?: string;
  products: Product[];
  standards?: string[];
}

export default function LiquidFlowMetersCatalog({
  heroTitle = "Liquid Flow Meters",
  categoryPath = "/products/flow-meters/liquid-flow-meters/",
  products,
  standards,
}: LiquidFlowMetersCatalogProps) {
  return (
    <SaaSCatalogExplorer
      heroTitle={heroTitle}
      categoryPath={categoryPath}
      products={products}
      standards={standards}
      variant="liquid"
    />
  );
}
