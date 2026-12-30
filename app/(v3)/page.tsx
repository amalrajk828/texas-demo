import type { Metadata } from "next";
import Script from "next/script";
import { preload } from "react-dom";
import { HeroPeekProvider } from "@/components/home/HeroPeekContext";
import { HeroThemeProvider } from "@/components/home/HeroThemeContext";
import HeroVideoOriginal from "@/components/home/HeroVideoOriginal";
import AboutPeekCard from "@/components/home/AboutPeekCard";
import HomeSections from "@/components/home/HomeSections";

export const metadata: Metadata = {
  title: {
    absolute: "Texas Technical Services Company - Innovative Industrial Solutions",
  },
  description:
    "Turnkey engineering architectures spanning Fiscal Metering Packages, Modular Process Skids, In-Situ Calibration, and SIL-3 Safety Systems across Kuwait, UAE, and the wider Arabian Gulf since 2008.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Texas Technical Services Company - Innovative Industrial Solutions",
    description:
      "Turnkey engineering architectures spanning Fiscal Metering Packages, Modular Process Skids, In-Situ Calibration, and SIL-3 Safety Systems across Kuwait, UAE, and the wider Arabian Gulf since 2008.",
    url: "/",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Texas Technical Services Company - Innovative Industrial Solutions",
    description:
      "Turnkey engineering architectures spanning Fiscal Metering Packages, Modular Process Skids, In-Situ Calibration, and SIL-3 Safety Systems across Kuwait, UAE, and the wider Arabian Gulf since 2008.",
    images: ["/og-default.png"],
  },
};

export default function HomePage() {
  preload("/videos/texas-hero-mobile-poster.jpg?v=4", {
    as: "image",
    media: "(max-width: 767px) and (orientation: portrait)",
  });
  preload("/videos/texas-hero-ipad-poster.jpg?v=5", {
    as: "image",
    media: "(min-width: 768px) and (max-width: 1366px) and (max-aspect-ratio: 29/20)",
  });
  preload("/videos/texas-hero-desktop-poster.jpg?v=10", {
    as: "image",
    media:
      "(orientation: landscape) and (max-width: 767px), (min-width: 768px) and (min-aspect-ratio: 3/2), (min-width: 1367px)",
  });

  return (
    <HeroThemeProvider theme="before">
      <HeroPeekProvider>
        <div className="home-hero-flow" data-hero-theme="before">
          <HeroVideoOriginal />
          <AboutPeekCard>
            <HomeSections />
          </AboutPeekCard>
        </div>
        <Script
          id="home-early-scroll"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var d=document.documentElement;var s=function(){if(window.scrollY>80){d.classList.add('home-early-scroll');}};s();window.addEventListener('scroll',s,{passive:true});window.__ttsStopEarlyScroll=function(){window.removeEventListener('scroll',s);};}catch(e){}})();",
          }}
        />
      </HeroPeekProvider>
    </HeroThemeProvider>
  );
}
