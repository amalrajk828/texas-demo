import type { Metadata } from "next";
import { preload } from "react-dom";
import HomeHeroShowcase from "@/components/home/HomeHeroShowcase";
import HomeSections from "@/components/home/HomeSections";

export const metadata: Metadata = {
  title: "Hero Showcase Demo",
  description:
    "Interactive hero and engineering showcase variations for Texas Technical Services Company.",
  alternates: { canonical: "/demo/" },
  robots: { index: false, follow: false },
};

export default function HomeDemoPage() {
  preload("/videos/texas-hero-mobile-poster.jpg?v=2", {
    as: "image",
    media: "(max-width: 767px) and (orientation: portrait)",
  });
  preload("/videos/texas-hero-desktop-poster.jpg?v=6", {
    as: "image",
    media: "(min-width: 768px), (orientation: landscape)",
  });

  return (
    <HomeHeroShowcase>
      <HomeSections />
    </HomeHeroShowcase>
  );
}
