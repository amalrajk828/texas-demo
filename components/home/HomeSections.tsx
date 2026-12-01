import React from "react";
import Image from "next/image";
import Link from "next/link";
import CardGrid from "@/components/v3/CardGrid";
import { Reveal } from "@/components/v3/motion/Reveal";
import EyebrowPill from "@/components/v3/EyebrowPill";
import ServiceCards from "@/components/home/ServiceCards";
import HomeCtaCard from "@/components/home/HomeCtaCard";
import PartnersWallSection from "@/components/partners/PartnersWallSection";

export default function HomeSections() {
  return (
    <div className="content-wrapper">
      {/* About Us Section */}
      <section id="about" className="content-section about-cover-section">
        <div className="section-container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">About Texas Technical Services</span>
              <h2 className="section-title">
                Why Was Texas Technical Services Established in 2008?
              </h2>
              <p className="section-subtitle">
                Texas Technical Service Company is an ISO 9001:2015 certified company established in
                2008. Primarily focused on flow measurement, inspection &amp; testing, and
                industrial automation for oil &amp; gas, power plants, manufacturing, and commercial
                sectors across Kuwait and the UAE.
              </p>
            </div>
          </Reveal>

          <CardGrid max={4} className="about-stats-grid">
            <Reveal delay={0}>
              <article className="stat-card card-wave-hover card-glass">
                <div className="card-content stat-card-content">
                  <div className="stat-number">18+</div>
                  <div className="stat-title">Years Industrial Precision</div>
                  <p className="stat-desc">
                    Delivering certified engineering and flow measurement excellence across Kuwait and
                    the GCC since 2008.
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="stat-card card-wave-hover card-glass">
                <div className="card-content stat-card-content">
                  <div className="stat-number">200+</div>
                  <div className="stat-title">Completed Skid Packages</div>
                  <p className="stat-desc">
                    Approved vendor delivering turnkey custody transfer solutions for KOC, KNPC, MEW,
                    and Chevron.
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.16}>
              <article className="stat-card card-wave-hover card-glass">
                <div className="card-content stat-card-content">
                  <div className="stat-number">16+</div>
                  <div className="stat-title">Global OEM Alliances</div>
                  <p className="stat-desc">
                    Strategic technology partnerships with tier-1 international manufacturers
                    including Emerson, SICK &amp; Endress+Hauser.
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.24}>
              <article className="stat-card card-wave-hover card-glass">
                <div className="card-content stat-card-content">
                  <div className="stat-number">100%</div>
                  <div className="stat-title">Certified Quality &amp; Safety</div>
                  <p className="stat-desc">
                    ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, UASL and Accurate accredited
                    operations.
                  </p>
                </div>
              </article>
            </Reveal>
          </CardGrid>

          <Reveal delay={0.1}>
            <div style={{ textAlign: "center", marginTop: "36px" }}>
              <Link href="/about-us/" className="btn btn-primary">
                Learn More About Our Company &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section Divider between About and Core Engineering Disciplines */}
      <div className="section-divider" aria-hidden="true">
        <svg viewBox="0 0 1200 130" role="presentation">
          <defs>
            <linearGradient id="sd-metal" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="92">
              <stop offset="0" stopColor="#fbf8f1" />
              <stop offset=".35" stopColor="#d8d0c0" />
              <stop offset=".7" stopColor="#b9af9c" />
              <stop offset="1" stopColor="#8f8573" />
            </linearGradient>
            <linearGradient id="sd-hi" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".45" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sd-inside" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#efe9dd" />
              <stop offset="1" stopColor="#ffffff" />
            </linearGradient>
            <radialGradient
              id="sd-glow"
              cx="600"
              cy="14"
              r="190"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(600 14) scale(1 .42) translate(-600 -14)"
            >
              <stop offset="0" stopColor="#fff6df" stopOpacity=".95" />
              <stop offset="1" stopColor="#fff6df" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sd-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4efe5" />
              <stop offset=".55" stopColor="#cfc6b4" />
              <stop offset="1" stopColor="#9d9380" />
            </linearGradient>
            <filter id="sd-soft" x="-5%" y="-20%" width="110%" height="160%">
              <feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#6b5a3c" floodOpacity=".28" />
            </filter>
            <path id="sd-pipe" d="M455 14 V52 Q455 92 497 92 H700 Q745 92 745 52 V14" />
            <path id="sd-pipe2" d="M690 14 V40 Q690 56 706 56 H724" />
          </defs>

          <path
            d="M8 40 Q8 11 40 11 H1160 Q1192 11 1192 40 V52 Q1192 84 1160 84 H775 Q750 84 745 62 H455 Q450 84 425 84 H40 Q8 84 8 52Z"
            fill="url(#sd-inside)"
            opacity=".85"
          />
          <rect x="360" y="0" width="480" height="112" fill="url(#sd-glow)" />

          <g filter="url(#sd-soft)">
            <path
              d="M455 62 Q447 84 410 84 H40 Q8 84 8 52 V40 Q8 11 40 11 H1160 Q1192 11 1192 40 V52 Q1192 84 1160 84 H790 Q753 84 745 62"
              fill="none"
              stroke="url(#sd-metal)"
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M30 7.5 H1170" stroke="url(#sd-hi)" strokeWidth="2" fill="none" />
          </g>

          <g fill="none">
            <use href="#sd-pipe" stroke="#8d8370" strokeWidth="31" opacity=".75" />
            <use href="#sd-pipe" stroke="#f6f1e6" strokeWidth="28.5" opacity=".9" />
            <use href="#sd-pipe" stroke="#8d8370" strokeWidth="28" strokeDasharray="1 4.2" opacity=".6" />
            <path
              d="M455 14 V52 Q455 92 497 92 H700 Q745 92 745 52 V14"
              fill="none"
              stroke="#8a302f"
              strokeWidth="3"
              strokeLinecap="round"
              opacity=".15"
            />
            <path
              className="sd-flow"
              pathLength={100}
              d="M455 14 V52 Q455 92 497 92 H700 Q745 92 745 52 V14"
            />
            <use href="#sd-pipe2" stroke="#8d8370" strokeWidth="13" opacity=".7" />
            <use href="#sd-pipe2" stroke="#f6f1e6" strokeWidth="11" opacity=".9" />
            <use href="#sd-pipe2" stroke="#8d8370" strokeWidth="11" strokeDasharray="1 3.5" opacity=".55" />
          </g>
          <g fill="url(#sd-body)" stroke="#8d8370" strokeWidth=".8">
            <rect x="441" y="14" width="28" height="7" rx="2" />
            <rect x="731" y="14" width="28" height="7" rx="2" />
            <rect x="683" y="14" width="14" height="5" rx="1.5" />
          </g>

          <g stroke="#8d8370" strokeWidth=".9">
            <rect x="545" y="73" width="10" height="38" rx="2" fill="url(#sd-body)" />
            <rect x="645" y="73" width="10" height="38" rx="2" fill="url(#sd-body)" />
            <rect x="555" y="78" width="90" height="28" fill="url(#sd-body)" />
            <rect x="590" y="58" width="20" height="21" fill="url(#sd-body)" />
            <circle cx="600" cy="46" r="21" fill="url(#sd-body)" />
            <circle cx="600" cy="46" r="16" fill="#fbf8f1" />
            <circle cx="600" cy="46" r="16" fill="none" strokeWidth=".6" strokeDasharray="1 2.4" />
            <path d="M600 46 L611 36" stroke="#8b2e2e" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="600" cy="46" r="2.2" fill="#8d8370" />
          </g>
          <g fill="#8d8370">
            <circle cx="550" cy="80" r="1.4" />
            <circle cx="550" cy="104" r="1.4" />
            <circle cx="650" cy="80" r="1.4" />
            <circle cx="650" cy="104" r="1.4" />
          </g>
        </svg>
      </div>

      {/* Services / Features Section */}
      <section id="services" className="content-section">
        <div className="section-container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">Core Engineering Disciplines</span>
              <h2 className="section-title">
                What Services Do We Offer for Industrial Automation and Flow Measurement?
              </h2>
              <p className="section-subtitle">
                Engineered modular skid packages, telemetric process automation, and full-spectrum
                calibration systems ensuring operational continuity and fiscal compliance across
                Kuwait and the GCC.
              </p>
            </div>
          </Reveal>

          <ServiceCards />

          <Reveal delay={0.1}>
            <div style={{ textAlign: "center", marginTop: "36px" }}>
              <Link href="/services/" className="btn btn-primary">
                Explore All 60+ Services &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section Divider between Services and Industries */}
      <div className="section-divider section-divider--pipes" aria-hidden="true">
        <svg viewBox="0 0 1200 190" role="presentation">
          <defs>
            <linearGradient id="sb-tank">
              <stop offset="0" stopColor="#b4ac9c" />
              <stop offset=".28" stopColor="#ece7dc" />
              <stop offset=".5" stopColor="#f7f4ec" />
              <stop offset=".8" stopColor="#d9d1c1" />
              <stop offset="1" stopColor="#9e9584" />
            </linearGradient>
            <linearGradient id="sb-el">
              <stop offset="0" stopColor="#c9c0af" />
              <stop offset=".3" stopColor="#ede8dd" />
              <stop offset=".6" stopColor="#d9d1c1" />
              <stop offset="1" stopColor="#aca392" />
            </linearGradient>
            <filter id="sb-blur" x="-20%" y="-200%" width="140%" height="500%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <pattern id="sb-r1" patternUnits="userSpaceOnUse" x="509.5" y="50" width="56" height="5.2">
              <path d="M0 1Q28 4.8 56 1" fill="none" stroke="#8d8370" strokeOpacity=".55" strokeWidth=".9" />
            </pattern>
            <pattern id="sb-r2" patternUnits="userSpaceOnUse" x="634.5" y="10" width="56" height="5.2">
              <path d="M0 1Q28 4.8 56 1" fill="none" stroke="#8d8370" strokeOpacity=".55" strokeWidth=".9" />
            </pattern>
            <pattern id="sb-r3" patternUnits="userSpaceOnUse" x="572.5" y="37" width="58" height="5.2">
              <path d="M0 1Q29 4.8 58 1" fill="none" stroke="#8d8370" strokeOpacity=".55" strokeWidth=".9" />
            </pattern>
            <linearGradient id="sb-shine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".7" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <clipPath id="sb-c1">
              <path d="M509.5 61.2V146.8A28 11.2 0 0 0 565.5 146.8V61.2Z" />
            </clipPath>
            <clipPath id="sb-c2">
              <path d="M572.5 48.6V161.4A29 11.6 0 0 0 630.5 161.4V48.6Z" />
            </clipPath>
            <clipPath id="sb-c3">
              <path d="M634.5 21.2V148.8A28 11.2 0 0 0 690.5 148.8V21.2Z" />
            </clipPath>
            <g id="sb-half">
              <path
                d="M122 56.5H90Q52 56.5 52 96V140Q52 158 72 158Q92 158 92 140V95Q92 87.5 102 87.5H122Z"
                fill="url(#sb-el)"
                stroke="#9b917f"
                strokeWidth=".8"
              />
              <path
                d="M66 66Q59 70 59 98V136"
                fill="none"
                stroke="#fff"
                strokeOpacity=".7"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <g fill="none">
                <path
                  id="sb-p"
                  d="M122 72H392C432 72 440 132 484 132H505"
                  stroke="#aca392"
                  strokeWidth="31"
                />
                <path
                  d="M122 72H392C432 72 440 132 484 132H505"
                  stroke="#d9d1c1"
                  strokeWidth="25.5"
                />
                <path
                  d="M122 72H392C432 72 440 132 484 132H505"
                  stroke="#efeae0"
                  strokeWidth="15.5"
                />
                <path
                  d="M122 72H392C432 72 440 132 484 132H505"
                  stroke="#8d8370"
                  strokeOpacity=".52"
                  strokeWidth="31"
                  strokeDasharray="1 4"
                />
                <path
                  d="M122 72H392C432 72 440 132 484 132H505"
                  stroke="#fff"
                  strokeOpacity=".6"
                  strokeWidth="2.4"
                  transform="translate(0 -8)"
                />
              </g>
              <rect x="498" y="113" width="12" height="38" rx="2.5" fill="url(#sb-el)" stroke="#9b917f" strokeWidth=".8" />
            </g>
          </defs>

          <g fill="#7a705d" opacity=".24" filter="url(#sb-blur)">
            <ellipse cx="72" cy="164" rx="38" ry="6" />
            <ellipse cx="1128" cy="164" rx="38" ry="6" />
            <ellipse cx="270" cy="156" rx="210" ry="5" />
            <ellipse cx="930" cy="156" rx="210" ry="5" />
            <ellipse cx="600" cy="178" rx="120" ry="7" />
          </g>

          <use href="#sb-half" />
          <use href="#sb-half" transform="translate(1200 0) scale(-1 1)" />

          <g fill="none" stroke="#8a302f" strokeWidth="3" strokeLinecap="round">
            <path opacity=".15" d="M72 150V102Q72 72 102 72H392C432 72 440 132 484 132H505" />
            <path opacity=".15" d="M695 132H716C760 132 768 72 808 72H1098Q1128 72 1128 102V150" />
            <path
              className="sb-flow sb-flow-l"
              pathLength={100}
              d="M72 150V102Q72 72 102 72H392C432 72 440 132 484 132H505"
            />
            <path
              className="sb-flow sb-flow-r"
              pathLength={100}
              d="M695 132H716C760 132 768 72 808 72H1098Q1128 72 1128 102V150"
            />
          </g>

          <path d="M509.5 61.2V146.8A28 11.2 0 0 0 565.5 146.8V61.2Z" fill="url(#sb-tank)" stroke="#9b917f" strokeWidth=".8" />
          <path d="M509.5 61.2V146.8A28 11.2 0 0 0 565.5 146.8V61.2Z" fill="url(#sb-r1)" />
          <g clipPath="url(#sb-c1)">
            <rect className="sb-shine sb-s1" x="503.5" y="40" width="16" height="130" fill="url(#sb-shine)" />
          </g>
          <ellipse cx="537.5" cy="61.2" rx="28" ry="11.2" fill="#ece7dc" stroke="#9b917f" strokeWidth=".8" />
          <ellipse cx="537.5" cy="61.2" rx="23" ry="8.7" fill="#d9d1c1" opacity=".7" />

          <path d="M634.5 21.2V148.8A28 11.2 0 0 0 690.5 148.8V21.2Z" fill="url(#sb-tank)" stroke="#9b917f" strokeWidth=".8" />
          <path d="M634.5 21.2V148.8A28 11.2 0 0 0 690.5 148.8V21.2Z" fill="url(#sb-r2)" />
          <g clipPath="url(#sb-c3)">
            <rect className="sb-shine sb-s3" x="628.5" y="10" width="16" height="150" fill="url(#sb-shine)" />
          </g>
          <ellipse cx="662.5" cy="21.2" rx="28" ry="11.2" fill="#ece7dc" stroke="#9b917f" strokeWidth=".8" />
          <ellipse cx="662.5" cy="21.2" rx="23" ry="8.7" fill="#d9d1c1" opacity=".7" />

          <g fill="none">
            <path d="M565.5 82H577.5" stroke="#aca392" strokeWidth="9" />
            <path d="M565.5 82H577.5" stroke="#d9d1c1" strokeWidth="7.4" />
            <path d="M628.5 82H641.5" stroke="#aca392" strokeWidth="9" />
            <path d="M628.5 82H641.5" stroke="#d9d1c1" strokeWidth="7.4" />
          </g>

          <path d="M572.5 48.6V161.4A29 11.6 0 0 0 630.5 161.4V48.6Z" fill="url(#sb-tank)" stroke="#9b917f" strokeWidth=".8" />
          <path d="M572.5 48.6V161.4A29 11.6 0 0 0 630.5 161.4V48.6Z" fill="url(#sb-r3)" />
          <g clipPath="url(#sb-c2)">
            <rect className="sb-shine sb-s2" x="566.5" y="28" width="16" height="145" fill="url(#sb-shine)" />
          </g>
          <ellipse cx="601.5" cy="48.6" rx="29" ry="11.6" fill="#ece7dc" stroke="#9b917f" strokeWidth=".8" />
          <ellipse cx="601.5" cy="48.6" rx="24" ry="9.1" fill="#d9d1c1" opacity=".7" />

          <g fill="none">
            <path d="M579.5 136Q561.5 142 563.5 128" stroke="#aca392" strokeWidth="10" />
            <path d="M579.5 136Q561.5 142 563.5 128" stroke="#d9d1c1" strokeWidth="8.2" />
            <path d="M579.5 136Q561.5 142 563.5 128" stroke="#efeae0" strokeWidth="5" />
            <path d="M589.5 40Q596.5 28 613.5 31H637.5" stroke="#aca392" strokeWidth="10" />
            <path d="M589.5 40Q596.5 28 613.5 31H637.5" stroke="#d9d1c1" strokeWidth="8.2" />
            <path d="M589.5 40Q596.5 28 613.5 31H637.5" stroke="#efeae0" strokeWidth="5" />
          </g>
        </svg>
      </div>

      {/* Industries Section */}
      <section id="industries" className="content-section">
        <div className="section-container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">Sectors &amp; Applications</span>
              <h2 className="section-title">Built for Mission-Critical Industries</h2>
              <p className="section-subtitle">
                Serving energy operators, petrochemical complexes, and municipal utilities across
                Kuwait and the Arabian Gulf.
              </p>
            </div>
          </Reveal>

          <CardGrid max={4} className="industries-grid">
            <Reveal delay={0}>
              <article className="industry-card card-wave-hover card-glass">
                <div className="card-content industry-card-content">
                  <div className="industry-badge">Upstream</div>
                  <h3 className="industry-title">Oil &amp; Gas Production</h3>
                  <p className="industry-desc">
                    Wellhead allocation, gathering centers, gas-oil separation plants (GOSP), and sour
                    crude pipeline custody transfer.
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="industry-card card-wave-hover card-glass">
                <div className="card-content industry-card-content">
                  <div className="industry-badge">Downstream</div>
                  <h3 className="industry-title">Refining &amp; Petrochemicals</h3>
                  <p className="industry-desc">
                    Refinery process control, custody transfer loading arms, blending skids, and continuous
                    emission monitoring.
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.16}>
              <article className="industry-card card-wave-hover card-glass">
                <div className="card-content industry-card-content">
                  <div className="industry-badge">Utilities</div>
                  <h3 className="industry-title">Power &amp; Desalination</h3>
                  <p className="industry-desc">
                    Thermal power plant steam and feedwater metering, RO desalination plant telemetry,
                    and turbine health monitoring.
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.24}>
              <article className="industry-card card-wave-hover card-glass">
                <div className="card-content industry-card-content">
                  <div className="industry-badge">Offshore</div>
                  <h3 className="industry-title">Marine Terminals &amp; Bunkering</h3>
                  <p className="industry-desc">
                    Offshore SPM buoy metering, jetty bunkering skids, tanker loading verification, and
                    ballast water monitoring.
                  </p>
                </div>
              </article>
            </Reveal>
          </CardGrid>

          <Reveal delay={0.1}>
            <div style={{ textAlign: "center", marginTop: "36px" }}>
              <Link href="/industries/" className="btn btn-primary">
                View All Industry Sectors &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section Divider between Industries and Technical Specifications */}
      <div className="section-divider section-divider--skid" aria-hidden="true">
        <svg viewBox="0 0 1200 164" role="presentation">
          <defs>
            <linearGradient id="sc-tank">
              <stop offset="0" stopColor="#b4ac9c" />
              <stop offset=".28" stopColor="#ece7dc" />
              <stop offset=".5" stopColor="#f7f4ec" />
              <stop offset=".8" stopColor="#d9d1c1" />
              <stop offset="1" stopColor="#9e9584" />
            </linearGradient>
            <linearGradient id="sc-pipe-v" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f2eee4" />
              <stop offset=".25" stopColor="#e3ddd0" />
              <stop offset=".55" stopColor="#d9d1c1" />
              <stop offset=".85" stopColor="#b8af9e" />
              <stop offset="1" stopColor="#9d9381" />
            </linearGradient>
            <linearGradient id="sc-el">
              <stop offset="0" stopColor="#c9c0af" />
              <stop offset=".3" stopColor="#ede8dd" />
              <stop offset=".6" stopColor="#d9d1c1" />
              <stop offset="1" stopColor="#aca392" />
            </linearGradient>
            <linearGradient id="sc-skid" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f3efe6" />
              <stop offset=".6" stopColor="#ddd6c7" />
              <stop offset="1" stopColor="#bfb6a4" />
            </linearGradient>
            <filter id="sc-blur" x="-15%" y="-200%" width="130%" height="500%">
              <feGaussianBlur stdDeviation="4.5" />
            </filter>
            <linearGradient id="sc-shine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".7" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <clipPath id="sc-c1">
              <path d="M2 26V122A31 10 0 0 0 64 122V26Z" />
            </clipPath>
            <g id="sc-elbow">
              <path
                d="M108 99H92Q70 99 70 122V134Q70 142 84 142Q98 142 98 134V131Q98 129 104 129H108Z"
                fill="url(#sc-el)"
                stroke="#9b917f"
                strokeWidth=".85"
              />
              <path
                d="M80 105Q75 107 75 123V133"
                fill="none"
                stroke="#fff"
                strokeOpacity=".65"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          </defs>

          {/* Soft Ground Shadows */}
          <g fill="#7a705d" opacity=".22" filter="url(#sc-blur)">
            <ellipse cx="33" cy="133" rx="42" ry="6.5" />
            <ellipse cx="600" cy="144" rx="515" ry="6.5" />
            <ellipse cx="1138" cy="117" rx="64" ry="5.5" />
          </g>

          {/* Right Side Isometric Metering Skid & Vessels */}
          <g>
            <path d="M1066 72L1198 62V106L1096 112Z" fill="url(#sc-skid)" stroke="#9b917f" strokeWidth=".85" />
            <path d="M1066 72L1096 112V117L1066 77Z" fill="#b4ac9c" stroke="#8d8370" strokeWidth=".8" />
            <path d="M1096 112L1198 106V111L1096 117Z" fill="#a89e8c" stroke="#8d8370" strokeWidth=".8" />

            {/* Two Small Skid Tanks */}
            <path d="M1138 58V92A14 5.2 0 0 0 1166 92V58Z" fill="url(#sc-tank)" stroke="#9b917f" strokeWidth=".75" />
            <ellipse cx="1152" cy="58" rx="14" ry="5.2" fill="#ece7dc" stroke="#9b917f" strokeWidth=".75" />
            <ellipse cx="1152" cy="58" rx="11" ry="3.8" fill="#d9d1c1" opacity=".65" />

            <path d="M1161 65V99A15 5.4 0 0 0 1191 99V65Z" fill="url(#sc-tank)" stroke="#9b917f" strokeWidth=".75" />
            <ellipse cx="1176" cy="65" rx="15" ry="5.4" fill="#ece7dc" stroke="#9b917f" strokeWidth=".75" />
            <ellipse cx="1176" cy="65" rx="12" ry="4" fill="#d9d1c1" opacity=".65" />

            {/* Small Skid Piping Loops */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1092 91V74Q1092 67 1102 67H1125Q1133 67 1133 75V96" stroke="#8d8370" strokeWidth="3.6" />
              <path d="M1092 91V74Q1092 67 1102 67H1125Q1133 67 1133 75V96" stroke="#ece7dc" strokeWidth="2.1" />
              <path d="M1108 97V79Q1108 73 1118 73H1139" stroke="#8d8370" strokeWidth="3.2" />
              <path d="M1108 97V79Q1108 73 1118 73H1139" stroke="#ece7dc" strokeWidth="1.8" />
            </g>
            <g fill="#d9d1c1" stroke="#8d8370" strokeWidth=".7">
              <rect x="1087" y="88" width="10" height="5" rx="1.5" />
              <rect x="1103" y="94" width="10" height="5" rx="1.5" />
              <rect x="1128" y="92" width="10" height="5" rx="1.5" />
            </g>
          </g>

          {/* Left Tank Connector Pipe (behind left elbow & pipe) */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M62 78H75Q84 78 84 88V106" stroke="#9b917f" strokeWidth="11" />
            <path d="M62 78H75Q84 78 84 88V106" stroke="#d9d1c1" strokeWidth="9" />
            <path d="M62 76H74Q82 76 82 86V102" stroke="#f7f4ec" strokeWidth="2.2" opacity=".7" />
          </g>
          <g fill="none" stroke="#8a302f" strokeWidth="3" strokeLinecap="round">
            <path opacity=".15" d="M84 106V88Q84 78 75 78H62" />
            <path
              className="sc-flow sc-flow-tank"
              pathLength={100}
              d="M84 106V88Q84 78 75 78H62"
            />
          </g>

          {/* Left Storage Tank */}
          <path d="M2 26V122A31 10 0 0 0 64 122V26Z" fill="url(#sc-tank)" stroke="#9b917f" strokeWidth=".85" />
          <g clipPath="url(#sc-c1)">
            <rect className="sc-shine" x="0" y="16" width="18" height="124" fill="url(#sc-shine)" />
          </g>
          <ellipse cx="33" cy="26" rx="31" ry="10" fill="#ece7dc" stroke="#9b917f" strokeWidth=".85" />
          <ellipse cx="33" cy="26" rx="26" ry="7.6" fill="#d9d1c1" opacity=".65" />

          {/* Main Horizontal Brushed Pipe & End Elbows */}
          <use href="#sc-elbow" />
          <use href="#sc-elbow" transform="translate(1200 0) scale(-1 1)" />
          <rect x="107" y="99" width="986" height="30" fill="url(#sc-pipe-v)" stroke="#9b917f" strokeWidth=".85" />
          <line x1="108" y1="105" x2="1092" y2="105" stroke="#fff" strokeOpacity=".55" strokeWidth="2.2" />

          <g fill="none" stroke="#8a302f" strokeWidth="3" strokeLinecap="round">
            <path opacity=".15" d="M1116 135V126Q1116 114 1094 114H106Q84 114 84 126V135" />
            <path
              className="sc-flow sc-flow-main"
              pathLength={100}
              d="M1116 135V126Q1116 114 1094 114H106Q84 114 84 126V135"
            />
          </g>

          {/* Center Spool Flange Rings */}
          <g fill="url(#sc-el)" stroke="#8d8370" strokeWidth=".8">
            <rect x="372" y="94" width="8" height="40" rx="2.5" />
            <rect x="770" y="94" width="8" height="40" rx="2.5" />
          </g>
          <g fill="#7a705d">
            <circle cx="376" cy="98" r="1.2" />
            <circle cx="376" cy="130" r="1.2" />
            <circle cx="774" cy="98" r="1.2" />
            <circle cx="774" cy="130" r="1.2" />
          </g>

          {/* Left Pressure Gauges */}
          <g stroke="#8d8370" strokeWidth=".75">
            <rect x="390.5" y="88" width="3" height="11" fill="url(#sc-tank)" />
            <circle cx="392" cy="83" r="5.5" fill="url(#sc-el)" />
            <circle cx="392" cy="83" r="3.8" fill="#fbf8f1" />
            <path d="M392 83L394.5 80.5" stroke="#7a705d" strokeWidth="1" strokeLinecap="round" />

            <rect x="418" y="94" width="8" height="5" rx="1" fill="url(#sc-tank)" />
            <rect x="420" y="79" width="4" height="15" fill="url(#sc-tank)" />
            <circle cx="422" cy="67" r="13" fill="url(#sc-el)" />
            <circle cx="422" cy="67" r="9.6" fill="#fbf8f1" />
            <circle cx="422" cy="67" r="9.6" fill="none" strokeWidth=".55" strokeDasharray="1 2.2" />
            <path d="M422 67L428.5 60.5" stroke="#7a705d" strokeWidth="1.3" strokeLinecap="round" />
            <circle cx="422" cy="67" r="1.6" fill="#8d8370" />
          </g>

          {/* Right Pressure Gauge & T-Handle Valve */}
          <g stroke="#8d8370" strokeWidth=".75">
            <rect x="736" y="94" width="8" height="5" rx="1" fill="url(#sc-tank)" />
            <rect x="738" y="79" width="4" height="15" fill="url(#sc-tank)" />
            <circle cx="740" cy="67" r="13" fill="url(#sc-el)" />
            <circle cx="740" cy="67" r="9.6" fill="#fbf8f1" />
            <circle cx="740" cy="67" r="9.6" fill="none" strokeWidth=".55" strokeDasharray="1 2.2" />
            <path d="M740 67L746.5 60.5" stroke="#7a705d" strokeWidth="1.3" strokeLinecap="round" />
            <circle cx="740" cy="67" r="1.6" fill="#8d8370" />

            <rect x="791.5" y="93" width="9" height="6" rx="1" fill="url(#sc-tank)" />
            <rect x="794" y="80" width="4" height="13" fill="url(#sc-tank)" />
            <rect x="784" y="76" width="24" height="4.5" rx="2.2" fill="url(#sc-el)" />
          </g>
        </svg>
      </div>

      {/* Products / Technical Specifications Section */}
      <section id="products" className="content-section">
        <div className="section-container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">Modular Engineering Packages</span>
              <h2 className="section-title">Turnkey Solutions &amp; Technical Specifications</h2>
              <p className="section-subtitle">
                Engineered, fabricated, wired, and tested in accordance with stringent API, ASME,
                and IEC specifications in collaboration with premier European and American
                manufacturers.
              </p>
            </div>
          </Reveal>

          <div className="products-preview-grid">
            <Reveal delay={0}>
              <div className="product-spec-unified-table">
                {/* Master Columns Header Bar (Matching Reference Spec Table Exactly) */}
                <div className="product-spec-columns-bar">
                  <span className="product-spec-col-key">PARAMETER</span>
                  <span className="product-spec-col-val">SPECIFICATION DETAIL</span>
                </div>

                <div className="product-spec-list">
                  <div className="spec-row">
                    <span className="spec-key">Piping &amp; Fabrication Standards</span>
                    <span className="spec-val">
                      <strong>ASME B31.3 / B31.4 / B31.8&bull;</strong> NACE MR0175 sour service compliance
                    </span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-key">Line Sizes &amp; Flow Capacity</span>
                    <span className="spec-val">
                      <strong>DN50 &ndash; DN1200</strong> (2&rdquo; through 48&rdquo;) &bull; Up to{" "}
                      <strong>8,500 m&sup3;/hr</strong> liquid / <strong>50 MMSCFD</strong> gas
                    </span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-key">Fluid Compatibility</span>
                    <span className="spec-val">
                      Crude Oil, Wet Gas, Condensate, Refined Hydrocarbons, High H2S Sour Streams
                    </span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-key">Measurement Accuracy</span>
                    <span className="spec-val">
                      <strong>&plusmn;0.15 %</strong> of measured volume (repeatability &le; &plusmn;0.02 % to API MPMS Ch. 5.8)
                    </span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-key">Operating Pressure Rating</span>
                    <span className="spec-val">
                      Up to <strong>420 bar</strong> (ANSI Class 150 to Class 2500 / API 10,000 psi)
                    </span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-key">NDT &amp; Quality Verification</span>
                    <span className="spec-val">
                      <strong>100% RT / UT</strong> flange &amp; weld verification &bull; FAT / SAT at Ahmadi Facility
                    </span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-key">Signal &amp; Telemetry Outputs</span>
                    <span className="spec-val">
                      Modbus TCP/RTU, OPC UA, HART 4–20 mA, PROFIBUS DP, Dual Pulse (API 5.5)
                    </span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-key">Standards &amp; Certifications</span>
                    <span className="spec-val">
                      API MPMS, AGA Report No. 9, OIML R117 / R137, ATEX / IECEx Zone 1 Ex d IIC T6
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div style={{ textAlign: "center", marginTop: "36px" }}>
              <Link href="/products/" className="btn btn-primary">
                Explore Full Products Catalog &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section Divider between Technical Specifications and Clients */}
      <div className="section-divider section-divider--tanker" aria-hidden="true">
        <svg viewBox="0 0 1200 220" role="presentation">
          <defs>
            <linearGradient id="sm-tank">
              <stop offset="0" stopColor="#b4ac9c" />
              <stop offset=".28" stopColor="#ece7dc" />
              <stop offset=".5" stopColor="#f7f4ec" />
              <stop offset=".8" stopColor="#d9d1c1" />
              <stop offset="1" stopColor="#9e9584" />
            </linearGradient>
            <linearGradient id="sm-pipe-v" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f2eee4" />
              <stop offset=".25" stopColor="#e3ddd0" />
              <stop offset=".55" stopColor="#d9d1c1" />
              <stop offset=".85" stopColor="#b8af9e" />
              <stop offset="1" stopColor="#9d9381" />
            </linearGradient>
            <linearGradient id="sm-el">
              <stop offset="0" stopColor="#c9c0af" />
              <stop offset=".3" stopColor="#ede8dd" />
              <stop offset=".6" stopColor="#d9d1c1" />
              <stop offset="1" stopColor="#aca392" />
            </linearGradient>
            <linearGradient id="sm-deck" x1="0" y1="0" x2="1" y2=".4">
              <stop offset="0" stopColor="#f3efe6" />
              <stop offset=".6" stopColor="#e0d9ca" />
              <stop offset="1" stopColor="#c7beae" />
            </linearGradient>
            <linearGradient id="sm-hull" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ebe5d8" />
              <stop offset=".6" stopColor="#d9d1c1" />
              <stop offset="1" stopColor="#b9b09e" />
            </linearGradient>
            <linearGradient id="sm-hull-low" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#d3beb2" />
              <stop offset=".55" stopColor="#bc9f91" />
              <stop offset="1" stopColor="#997c6f" />
            </linearGradient>
            <linearGradient id="sm-cav" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#897f6e" />
              <stop offset=".5" stopColor="#aba190" />
              <stop offset="1" stopColor="#c8bfae" />
            </linearGradient>
            <filter id="sm-blur" x="-15%" y="-200%" width="130%" height="500%">
              <feGaussianBlur stdDeviation="4.5" />
            </filter>
            <clipPath id="sm-hull-clip">
              <path d="M864 53C856 115 884 166 950 189C1018 206 1118 205 1199 188V14L864 53Z" />
            </clipPath>
            <linearGradient id="se-shine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".7" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <clipPath id="se-c1">
              <path d="M2 58V130A31 9.5 0 0 0 64 130V58Z" />
            </clipPath>
            <clipPath id="se-c2">
              <path d="M958 122V144A8 3 0 0 0 974 144V122Z" />
            </clipPath>
            <clipPath id="se-c3">
              <path d="M1088 102V130A9 3.4 0 0 0 1106 130V102Z" />
            </clipPath>
          </defs>

          {/* Soft Ground Shadows */}
          <g fill="#7a705d" opacity=".22" filter="url(#sm-blur)">
            <ellipse cx="33" cy="137" rx="34" ry="5.5" />
            <ellipse cx="490" cy="147" rx="418" ry="6" />
            <ellipse cx="1064" cy="208" rx="126" ry="7.5" />
          </g>

          {/* Cutaway Marine Tanker / Cargo Manifold (Right) */}
          <g>
            {/* Keel Skeg / Rudder Tab */}
            <path
              d="M956 186L954 210L974 213L978 190Z"
              fill="url(#sm-hull-low)"
              stroke="#8d776c"
              strokeWidth=".85"
            />

            {/* Outer Tanker Hull Shell & Clipped Lower Anti-Fouling Band */}
            <path
              d="M864 53C856 115 884 166 950 189C1018 206 1118 205 1199 188V14L864 53Z"
              fill="url(#sm-hull)"
            />
            <g clipPath="url(#sm-hull-clip)">
              <path
                d="M880 148C950 168 1086 168 1199 150V212H880Z"
                fill="url(#sm-hull-low)"
              />
              <path
                d="M882 146C952 164 1086 164 1199 146"
                fill="none"
                stroke="#f7f4ec"
                strokeOpacity=".7"
                strokeWidth="1.8"
              />
            </g>
            <path
              d="M864 53C856 115 884 166 950 189C1018 206 1118 205 1199 188V14L864 53Z"
              fill="none"
              stroke="#8d8370"
              strokeWidth=".9"
            />

            {/* Upper Perspective Tanker Deck & Piping Spine */}
            <path
              d="M864 53L1199 14V38L924 68L864 53Z"
              fill="url(#sm-deck)"
              stroke="#8d8370"
              strokeWidth=".85"
            />
            <g stroke="#9e9584" strokeWidth=".75" fill="none">
              <path d="M868 50L1199 11" />
              <path d="M902 47V51M936 43V47M970 39V43M1004 35V39M1038 31V35M1072 27V31M1106 23V27M1140 19V23M1174 15V19" />
              <path d="M918 54L1199 21" stroke="#c0b7a6" strokeWidth="2.4" />
              <path d="M926 57L1199 25" stroke="#d9d1c1" strokeWidth="1.8" />
              <path d="M934 60L1199 29" stroke="#b4ac9c" strokeWidth="1.8" />
            </g>

            {/* Mast & Radar Crossbars */}
            <g stroke="#8d8370" strokeLinecap="round" fill="none">
              <path d="M976 44V13" strokeWidth="2.2" />
              <path d="M965 20H987M970 15H982" strokeWidth="1.4" />
              <rect x="971" y="25" width="10" height="3" rx="1" fill="#d9d1c1" strokeWidth=".7" />
              <path d="M976 18L957 45M976 21L996 41" strokeWidth=".65" opacity=".65" />
            </g>

            {/* Cutaway Pump-Room Cavity */}
            <path
              d="M876 58L924 68L1136 44C1130 98 1110 132 1084 148L936 164C892 150 872 110 876 58Z"
              fill="url(#sm-cav)"
              stroke="#7a705d"
              strokeWidth=".9"
            />

            {/* Internal Hull Frame Ribs & Lower Under-Deck Girders */}
            <g stroke="#9b917f" strokeOpacity=".55" strokeWidth=".9" fill="none">
              <path d="M895 62C890 105 904 138 936 156" />
              <path d="M924 68C920 104 930 132 952 148" />
              <path d="M956 64V138M988 61V135M1020 57V132M1052 54V128M1084 50V126M1112 47V120" />
            </g>

            {/* Internal Pump-Room Steel Floor Plate & Supports */}
            <path
              d="M918 142L1094 125L1118 139L938 159Z"
              fill="#dfd8c9"
              stroke="#8d8370"
              strokeWidth=".8"
            />
            <path
              d="M918 142L938 159V164L918 147Z"
              fill="#a89e8c"
              stroke="#7a705d"
              strokeWidth=".75"
            />
            <path
              d="M938 159L1118 139V144L938 164Z"
              fill="#b8af9e"
              stroke="#7a705d"
              strokeWidth=".75"
            />
            <g stroke="#7a705d" strokeWidth="1.4" opacity=".6">
              <path d="M958 158V163M994 154V159M1032 150V155M1070 146V151" />
            </g>

            {/* Overhead Diagonal Pipe-Rack & Crane Bracing */}
            <g stroke="#7a705d" fill="none" strokeLinecap="round">
              <path d="M998 59L1034 114M1014 57L1052 110" strokeWidth="2.8" />
              <path d="M998 59L1034 114M1014 57L1052 110" stroke="#e5dfd1" strokeWidth="1.4" />
              <path d="M1074 51L1036 108" strokeWidth="2.2" />
              <path d="M1074 51L1036 108" stroke="#d9d1c1" strokeWidth="1.1" />
            </g>

            {/* Internal Cargo Manifold Header & Three Valve Assemblies */}
            <g>
              <path
                d="M926 111L1098 100V116L926 128Z"
                fill="url(#sm-pipe-v)"
                stroke="#7a705d"
                strokeWidth=".85"
              />
              <g fill="none" stroke="#8a302f" strokeWidth="3" strokeLinecap="round">
                <path opacity=".15" d="M921 118L1094 108" />
                <path className="se-flow se-flow-vessel" pathLength={100} d="M921 118L1094 108" />
              </g>
              {/* Aux Separator Vessels on Deck */}
              <path
                d="M958 122V144A8 3 0 0 0 974 144V122Z"
                fill="url(#sm-tank)"
                stroke="#7a705d"
                strokeWidth=".75"
              />
              <g clipPath="url(#se-c2)">
                <rect className="se-shine se-s2" x="954" y="118" width="8" height="32" fill="url(#se-shine)" />
              </g>
              <ellipse cx="966" cy="122" rx="8" ry="3" fill="#ece7dc" stroke="#7a705d" strokeWidth=".75" />
              <path
                d="M1088 102V130A9 3.4 0 0 0 1106 130V102Z"
                fill="url(#sm-tank)"
                stroke="#7a705d"
                strokeWidth=".75"
              />
              <g clipPath="url(#se-c3)">
                <rect className="se-shine se-s3" x="1084" y="98" width="8" height="38" fill="url(#se-shine)" />
              </g>
              <ellipse cx="1097" cy="102" rx="9" ry="3.4" fill="#ece7dc" stroke="#7a705d" strokeWidth=".75" />

              {/* Three Valve Risers & Handwheels */}
              <g stroke="#7a705d" strokeWidth=".75">
                <rect x="992" y="96" width="12" height="36" rx="2" fill="url(#sm-tank)" />
                <rect x="989" y="106" width="18" height="16" rx="2" fill="url(#sm-el)" />
                <line x1="998" y1="86" x2="998" y2="96" strokeWidth="2.4" />
                <ellipse cx="998" cy="86" rx="8.5" ry="3.2" fill="#ece7dc" />
                <ellipse cx="998" cy="86" rx="5.5" ry="1.8" fill="none" />

                <rect x="1030" y="93" width="12" height="36" rx="2" fill="url(#sm-tank)" />
                <rect x="1027" y="103" width="18" height="16" rx="2" fill="url(#sm-el)" />
                <line x1="1036" y1="83" x2="1036" y2="93" strokeWidth="2.4" />
                <ellipse cx="1036" cy="83" rx="8.5" ry="3.2" fill="#ece7dc" />
                <ellipse cx="1036" cy="83" rx="5.5" ry="1.8" fill="none" />

                <rect x="1066" y="90" width="12" height="36" rx="2" fill="url(#sm-tank)" />
                <rect x="1063" y="100" width="18" height="16" rx="2" fill="url(#sm-el)" />
                <line x1="1072" y1="80" x2="1072" y2="90" strokeWidth="2.4" />
                <ellipse cx="1072" cy="80" rx="8.5" ry="3.2" fill="#ece7dc" />
                <ellipse cx="1072" cy="80" rx="5.5" ry="1.8" fill="none" />
              </g>
            </g>

            {/* Cutaway Frame Edge & Outer Right Hull Seam Lines */}
            <path
              d="M864 53L876 58M1146 35C1140 94 1122 128 1094 148M1176 32V146"
              fill="none"
              stroke="#9e9584"
              strokeOpacity=".55"
              strokeWidth=".85"
            />

            {/* Bolted Circular Hull Manifold Flange */}
            <g>
              <ellipse cx="927" cy="118" rx="18" ry="30" fill="#b4ac9c" stroke="#7a705d" strokeWidth=".9" />
              <ellipse cx="921" cy="118" rx="18" ry="30" fill="url(#sm-el)" stroke="#7a705d" strokeWidth=".9" />
              <ellipse cx="920" cy="118" rx="11.5" ry="20" fill="#cfc7b7" stroke="#8d8370" strokeWidth=".8" />
              <g fill="#7a705d">
                <circle cx="935.5" cy="118" r="1.4" />
                <circle cx="933.6" cy="130.5" r="1.4" />
                <circle cx="928.3" cy="139.7" r="1.4" />
                <circle cx="921" cy="143" r="1.4" />
                <circle cx="913.8" cy="139.7" r="1.4" />
                <circle cx="908.4" cy="130.5" r="1.4" />
                <circle cx="908.4" cy="105.5" r="1.4" />
                <circle cx="913.8" cy="96.3" r="1.4" />
                <circle cx="921" cy="93" r="1.4" />
                <circle cx="928.3" cy="96.3" r="1.4" />
                <circle cx="933.6" cy="105.5" r="1.4" />
              </g>
            </g>
          </g>

          {/* Left Tank Connector Pipe (behind left elbow & tank) */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M62 84H75Q84 84 84 94V112" stroke="#9b917f" strokeWidth="10" />
            <path d="M62 84H75Q84 84 84 94V112" stroke="#d9d1c1" strokeWidth="8" />
            <path d="M62 82H74Q82 82 82 92V108" stroke="#f7f4ec" strokeWidth="2" opacity=".7" />
          </g>
          <g fill="none" stroke="#8a302f" strokeWidth="3" strokeLinecap="round">
            <path opacity=".15" d="M62 84H75Q84 84 84 94V112" />
            <path className="se-flow se-flow-tank" pathLength={100} d="M62 84H75Q84 84 84 94V112" />
          </g>

          {/* Left Cylindrical Storage Tank */}
          <path d="M2 58V130A31 9.5 0 0 0 64 130V58Z" fill="url(#sm-tank)" stroke="#9b917f" strokeWidth=".85" />
          <path d="M2 122A31 9.5 0 0 0 64 122" fill="none" stroke="#9b917f" strokeOpacity=".4" strokeWidth=".75" />
          <g clipPath="url(#se-c1)">
            <rect className="se-shine se-s1" x="0" y="50" width="18" height="94" fill="url(#se-shine)" />
          </g>
          <ellipse cx="33" cy="58" rx="31" ry="9.5" fill="#ece7dc" stroke="#9b917f" strokeWidth=".85" />
          <ellipse cx="33" cy="58" rx="26" ry="7.2" fill="#d9d1c1" opacity=".6" />

          {/* Main Horizontal Brushed Pipe & Left Swept Elbow */}
          <g>
            <path
              d="M128 104H112C92 104 79 111 68 125Q64 136 86 143C96 134 103 132 114 132H128Z"
              fill="url(#sm-pipe-v)"
              stroke="#9b917f"
              strokeWidth=".85"
            />
            <path
              d="M127 109H110C94 109 83 114 73 126"
              fill="none"
              stroke="#fff"
              strokeOpacity=".6"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M70 126Q75 135 86 142"
              fill="none"
              stroke="#9b917f"
              strokeOpacity=".5"
              strokeWidth=".8"
            />

            <rect x="128" y="104" width="790" height="28" fill="url(#sm-pipe-v)" stroke="#9b917f" strokeWidth=".85" />
            <line x1="129" y1="109.5" x2="916" y2="109.5" stroke="#fff" strokeOpacity=".55" strokeWidth="2.1" />
            <g stroke="#9b917f" strokeOpacity=".55" strokeWidth=".8">
              <line x1="128" y1="104" x2="128" y2="132" />
              <line x1="133" y1="104" x2="133" y2="132" />
            </g>
            <g fill="none" stroke="#8a302f" strokeWidth="3" strokeLinecap="round">
              <path opacity=".15" d="M79 132Q91 118 112 118H915" />
              <path className="se-flow se-flow-main" pathLength={100} d="M79 132Q91 118 112 118H915" />
            </g>
            <rect x="907" y="101" width="11" height="34" rx="2.5" fill="url(#sm-el)" stroke="#8d8370" strokeWidth=".85" />
          </g>

          {/* Left Spool Flange Collar & Gauges */}
          <g fill="url(#sm-el)" stroke="#8d8370" strokeWidth=".8">
            <rect x="382" y="99" width="7.5" height="38" rx="2.2" />
          </g>
          <g fill="#7a705d">
            <circle cx="385.8" cy="103" r="1.1" />
            <circle cx="385.8" cy="133" r="1.1" />
          </g>

          <g stroke="#8d8370" strokeWidth=".75">
            {/* Small Gauge */}
            <rect x="398.5" y="93" width="3" height="11" fill="url(#sm-tank)" />
            <circle cx="400" cy="88" r="5" fill="url(#sm-el)" />
            <circle cx="400" cy="88" r="3.4" fill="#fbf8f1" />
            <path d="M400 88L402.2 85.8" stroke="#7a705d" strokeWidth=".95" strokeLinecap="round" />

            {/* Main Left Gauge */}
            <rect x="424" y="99" width="8" height="5" rx="1" fill="url(#sm-tank)" />
            <rect x="426" y="84" width="4" height="15" fill="url(#sm-tank)" />
            <circle cx="428" cy="73" r="12" fill="url(#sm-el)" />
            <circle cx="428" cy="73" r="8.8" fill="#fbf8f1" />
            <circle cx="428" cy="73" r="8.8" fill="none" strokeWidth=".55" strokeDasharray="1 2.1" />
            <path d="M428 73L434 67" stroke="#7a705d" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="428" cy="73" r="1.5" fill="#8d8370" />

            {/* Right Gauge */}
            <rect x="738" y="99" width="8" height="5" rx="1" fill="url(#sm-tank)" />
            <rect x="740" y="84" width="4" height="15" fill="url(#sm-tank)" />
            <circle cx="742" cy="73" r="12" fill="url(#sm-el)" />
            <circle cx="742" cy="73" r="8.8" fill="#fbf8f1" />
            <circle cx="742" cy="73" r="8.8" fill="none" strokeWidth=".55" strokeDasharray="1 2.1" />
            <path d="M742 73L748 67" stroke="#7a705d" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="742" cy="73" r="1.5" fill="#8d8370" />

            {/* T-Handle Valve */}
            <rect x="779.5" y="98" width="9" height="6" rx="1" fill="url(#sm-tank)" />
            <rect x="782" y="85" width="4" height="13" fill="url(#sm-tank)" />
            <rect x="772" y="81" width="24" height="4.2" rx="2.1" fill="url(#sm-el)" />
          </g>
        </svg>
      </div>

      {/* Clients Section */}
      <section id="clients" className="content-section">
        <div className="section-container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">Field Proven Trust</span>
              <h2 className="section-title">Validated by Regional Operators</h2>
              <p className="section-subtitle">
                Measurable impact on measurement uncertainty, fiscal reconciliation, and plant
                safety across the Middle East&apos;s most demanding energy projects.
              </p>
            </div>
          </Reveal>

          <div className="clients-logo-grid">
            <Reveal delay={0}>
              <div className="client-logo-item">
                <div className="client-logo-box">
                  <div className="client-logo-inner">
                    <Image
                      src="/clients/koc.svg"
                      alt="Kuwait Oil Company (KOC)"
                      className="client-logo-img"
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 150px"
                    />
                  </div>
                </div>
                <span className="client-logo-name">Kuwait Oil Company (KOC)</span>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="client-logo-item">
                <div className="client-logo-box">
                  <div className="client-logo-inner">
                    <Image
                      src="/clients/knpc.svg"
                      alt="Kuwait National Petroleum Company (KNPC)"
                      className="client-logo-img"
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 150px"
                    />
                  </div>
                </div>
                <span className="client-logo-name">KNPC</span>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="client-logo-item">
                <div className="client-logo-box">
                  <div className="client-logo-inner">
                    <Image
                      src="/clients/kgoc-clean.png"
                      alt="Kuwait Gulf Oil Company (KGOC)"
                      className="client-logo-img"
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 150px"
                    />
                  </div>
                </div>
                <span className="client-logo-name">KGOC</span>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="client-logo-item">
                <div className="client-logo-box">
                  <div className="client-logo-inner">
                    <Image
                      src="/clients/mew.svg"
                      alt="Ministry of Electricity & Water & Renewable Energy"
                      className="client-logo-img"
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 150px"
                    />
                  </div>
                </div>
                <span className="client-logo-name">MEW Kuwait</span>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="client-logo-item">
                <div className="client-logo-box">
                  <div className="client-logo-inner">
                    <Image
                      src="/clients/chevron.svg"
                      alt="Chevron"
                      className="client-logo-img"
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 150px"
                    />
                  </div>
                </div>
                <span className="client-logo-name">Chevron</span>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="client-logo-item">
                <div className="client-logo-box">
                  <div className="client-logo-inner">
                    <Image
                      src="/clients/kuwaitcement.svg"
                      alt="Kuwait Cement Company"
                      className="client-logo-img"
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 150px"
                    />
                  </div>
                </div>
                <span className="client-logo-name">Kuwait Cement</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div style={{ textAlign: "center", marginTop: "40px" }}>
              <Link href="/clients/" className="btn btn-primary">
                View All Approved Clients &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Authorized Partnerships & Dealerships Section */}
      <div id="partners">
        <PartnersWallSection />
      </div>

      {/* Blog / Engineering Insights Section */}
      <section id="blog" className="content-section">
        <div className="section-container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">Knowledge &amp; Innovation</span>
              <h2 className="section-title">Metrology &amp; Engineering Insights</h2>
              <p className="section-subtitle">
                Technical guides, metrological standards analysis, and automation case studies
                authored by Texas Technical Services specialists.
              </p>
            </div>
          </Reveal>

          <CardGrid max={3}>
            <Reveal delay={0}>
              <article className="blog-card card-wave-hover card-glass">
                <div className="card-content blog-card-content">
                  <div className="blog-meta">Flow Measurement &bull; 10 min read</div>
                  <h3 className="blog-title">
                    What Is Custody Transfer Metering? A Complete Guide to Standards and Accuracy
                  </h3>
                  <p className="blog-excerpt">
                    Critical principles of fiscal custody metering, including API MPMS and AGA
                    compliance, flow meter selection, and calibration for the Oil &amp; Gas sector.
                  </p>
                  <Link href="/blog/custody-transfer-metering-guide/" className="blog-link">
                    Read Technical Guide &rarr;
                  </Link>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="blog-card card-wave-hover card-glass">
                <div className="card-content blog-card-content">
                  <div className="blog-meta">Industrial Automation &bull; 8 min read</div>
                  <h3 className="blog-title">
                    SCADA System Upgrades: Modernizing Legacy Control Architectures
                  </h3>
                  <p className="blog-excerpt">
                    Discover key indicators for control system migration. Learn how industrial
                    automation modernization reduces downtime and improves plant OT cyber security.
                  </p>
                  <Link href="/blog/scada-system-upgrade-guide/" className="blog-link">
                    Read Technical Guide &rarr;
                  </Link>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.16}>
              <article className="blog-card card-wave-hover card-glass">
                <div className="card-content blog-card-content">
                  <div className="blog-meta">NDT &amp; Inspection &bull; 10 min read</div>
                  <h3 className="blog-title">
                    Non-Destructive Testing (NDT) Methods: A Complete Technical Guide
                  </h3>
                  <p className="blog-excerpt">
                    A comprehensive overview of industrial NDT methods including UT, RT, MT, PT, and
                    TOFD for pipelines, pressure equipment, and structural integrity.
                  </p>
                  <Link href="/blog/" className="blog-link">
                    Read Technical Guide &rarr;
                  </Link>
                </div>
              </article>
            </Reveal>
          </CardGrid>

          <Reveal delay={0.1}>
            <div style={{ textAlign: "center", marginTop: "36px" }}>
              <Link href="/blog/" className="btn btn-primary">
                Browse All Metrology Insights &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Call to Action / Contact Us Section */}
      <section id="contact" className="content-section cta-section">
        <div className="section-container">
          <Reveal delay={0}>
            <HomeCtaCard />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
