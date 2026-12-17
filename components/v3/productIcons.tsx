import React from "react";
import {
  Gauge,
  Boxes,
  Activity,
  Radio,
  Wrench,
  Workflow,
  Cpu,
  Monitor,
  Tablet,
  Zap,
  Droplets,
  Wind,
  Flame,
  ShieldCheck,
  Layers,
  SlidersHorizontal,
  Globe,
  Brain,
  Factory,
  Building2,
  Snowflake,
  Pipette,
  HardHat,
  FileText,
  type LucideIcon,
} from "lucide-react";

export type NavHierarchyIconKey =
  | "gauge"
  | "boxes"
  | "activity"
  | "radio"
  | "wrench"
  | "workflow"
  | "cpu"
  | "monitor"
  | "tablet"
  | "zap"
  | "droplets"
  | "wind"
  | "flame"
  | "shield"
  | "layers"
  | "sliders"
  | "globe"
  | "brain"
  | "factory"
  | "building"
  | "snowflake"
  | "pipette"
  | "hardhat"
  | "filetext";

export const PRODUCT_ICON_MAP: Record<NavHierarchyIconKey, LucideIcon> = {
  gauge: Gauge,
  boxes: Boxes,
  activity: Activity,
  radio: Radio,
  wrench: Wrench,
  workflow: Workflow,
  cpu: Cpu,
  monitor: Monitor,
  tablet: Tablet,
  zap: Zap,
  droplets: Droplets,
  wind: Wind,
  flame: Flame,
  shield: ShieldCheck,
  layers: Layers,
  sliders: SlidersHorizontal,
  globe: Globe,
  brain: Brain,
  factory: Factory,
  building: Building2,
  snowflake: Snowflake,
  pipette: Pipette,
  hardhat: HardHat,
  filetext: FileText,
};

export function ProductHierarchyIcon({
  iconKey,
  size = 17,
  className = "",
}: {
  iconKey: NavHierarchyIconKey;
  size?: number;
  className?: string;
}) {
  const Icon = PRODUCT_ICON_MAP[iconKey] || Gauge;
  return <Icon size={size} strokeWidth={2} className={className} aria-hidden="true" />;
}
