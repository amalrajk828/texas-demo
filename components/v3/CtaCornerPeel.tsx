import { useId } from "react";

const FOLD_SPINE =
  "M 52 0 C 92 48, 128 88, 162 122 C 194 154, 226 182, 260 208";

const REVEALED_PATH = `${FOLD_SPINE} L 260 0 Z`;

const FLAP_PATH =
  "M 52 0 C 46 56, 52 104, 74 134 C 86 150, 102 166, 124 176 C 162 192, 212 198, 260 208 C 226 182, 194 154, 162 122 C 128 88, 92 48, 52 0 Z";

const FLAP_LIT_RIM =
  "M 52 0 C 46 56, 52 104, 74 134 C 86 150, 102 166, 124 176";

interface CtaCornerPeelProps {
  /** Use "compact" on medium-width cards (e.g. HomeCtaCard) to keep clear margin from headings. */
  size?: "default" | "compact";
}

/**
 * Pure CSS/SVG top-right corner page-peel effect revealing a deep brand-crimson
 * (#8a302f) surface underneath with a near-white grid-textured curled paper flap.
 */
export default function CtaCornerPeel({ size = "default" }: CtaCornerPeelProps) {
  const uid = useId().replace(/:/g, "");
  const clipRevId = `cta-peel-rev-${uid}`;
  const clipFlapId = `cta-peel-flap-clip-${uid}`;
  const redBackGradId = `cta-peel-red-bg-${uid}`;
  const redGridId = `cta-peel-red-grid-${uid}`;
  const flapPaperGradId = `cta-peel-paper-bg-${uid}`;
  const flapGridId = `cta-peel-paper-grid-${uid}`;
  const redShadowFilterId = `cta-peel-red-sh-${uid}`;
  const redTightFilterId = `cta-peel-red-tight-${uid}`;
  const cardCastFilterId = `cta-peel-card-sh-${uid}`;
  const cardContactFilterId = `cta-peel-card-ct-${uid}`;
  const creaseBlurFilterId = `cta-peel-crease-bl-${uid}`;
  const ridgeBlurFilterId = `cta-peel-ridge-bl-${uid}`;

  const cornerClassName =
    size === "compact"
      ? "cta-peel-corner cta-peel-corner--compact"
      : "cta-peel-corner";

  return (
    <div className={cornerClassName} aria-hidden="true">
      <svg
        viewBox="0 0 260 260"
        width="100%"
        height="100%"
        className="block overflow-visible"
        fill="none"
      >
        <defs>
          <clipPath id={clipRevId}>
            <path d={REVEALED_PATH} />
          </clipPath>

          <clipPath id={clipFlapId}>
            <path d={FLAP_PATH} />
          </clipPath>

          {/* Exposed brand crimson backing: deep maroon near fold -> lighter red at corner */}
          <linearGradient
            id={redBackGradId}
            gradientUnits="userSpaceOnUse"
            x1="146"
            y1="118"
            x2="256"
            y2="8"
          >
            <stop offset="0%" stopColor="#561615" />
            <stop offset="38%" stopColor="#7c2827" />
            <stop offset="72%" stopColor="#8a302f" />
            <stop offset="100%" stopColor="#a03c3b" />
          </linearGradient>

          {/* Subtle architectural grid overlay on exposed crimson */}
          <pattern id={redGridId} width="18" height="18" patternUnits="userSpaceOnUse">
            <path
              d="M 18 0 L 0 0 0 18"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.065"
              strokeWidth="0.7"
            />
          </pattern>

          {/* Pale near-white/cool-grey back of paper flap: lightest toward top-left tip, shaded toward fold */}
          <linearGradient
            id={flapPaperGradId}
            gradientUnits="userSpaceOnUse"
            x1="80"
            y1="148"
            x2="162"
            y2="110"
          >
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="38%" stopColor="#f4f6f9" />
            <stop offset="76%" stopColor="#e5e9f0" />
            <stop offset="100%" stopColor="#ccd3de" />
          </linearGradient>

          {/* Very faint grid texture on the peeled-back sheet underside */}
          <pattern id={flapGridId} width="14" height="14" patternUnits="userSpaceOnUse">
            <path
              d="M 14 0 L 0 0 0 14"
              fill="none"
              stroke="#64748b"
              strokeOpacity="0.08"
              strokeWidth="0.65"
            />
          </pattern>

          <filter id={redShadowFilterId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="10" />
          </filter>

          <filter id={redTightFilterId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>

          <filter id={cardCastFilterId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="9.5" />
          </filter>

          <filter id={cardContactFilterId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>

          <filter id={creaseBlurFilterId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>

          <filter id={ridgeBlurFilterId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
        </defs>

        {/* Soft blurred cast shadow offset toward bottom-left onto the white card body */}
        <path
          d={FLAP_PATH}
          transform="translate(-7, 9)"
          fill="#0f172a"
          fillOpacity="0.14"
          filter={`url(#${cardCastFilterId})`}
        />
        <path
          d={FLAP_PATH}
          transform="translate(-2.5, 3.5)"
          fill="#0f172a"
          fillOpacity="0.11"
          filter={`url(#${cardContactFilterId})`}
        />

        {/* Exposed dark brand-crimson surface revealed under the peeled corner */}
        <g clipPath={`url(#${clipRevId})`}>
          <rect width="260" height="260" fill={`url(#${redBackGradId})`} />
          <rect width="260" height="260" fill={`url(#${redGridId})`} />

          {/* Inner shadow cast near the fold and from the lifted flap onto the red surface */}
          <path
            d={FOLD_SPINE}
            stroke="#1e0404"
            strokeOpacity="0.54"
            strokeWidth="22"
            strokeLinecap="round"
            filter={`url(#${redShadowFilterId})`}
          />
          <path
            d={FLAP_PATH}
            transform="translate(8, -5)"
            fill="#1f0505"
            fillOpacity="0.45"
            filter={`url(#${redShadowFilterId})`}
          />
          <path
            d={FOLD_SPINE}
            stroke="#160202"
            strokeOpacity="0.52"
            strokeWidth="7"
            filter={`url(#${redTightFilterId})`}
          />
        </g>

        {/* Peeled-back flap (near-white/pale-grey grid underside) */}
        <g clipPath={`url(#${clipFlapId})`}>
          <rect width="260" height="260" fill={`url(#${flapPaperGradId})`} />
          <rect width="260" height="260" fill={`url(#${flapGridId})`} />

          {/* Narrow dark-to-transparent fold crease shading along the spine */}
          <path
            d={FOLD_SPINE}
            stroke="#475569"
            strokeOpacity="0.44"
            strokeWidth="9.5"
            filter={`url(#${creaseBlurFilterId})`}
          />

          {/* Thin bright specular bend highlight right next to the crease */}
          <path
            d={FOLD_SPINE}
            transform="translate(-4.5, 4.5)"
            stroke="#ffffff"
            strokeOpacity="0.95"
            strokeWidth="3.2"
            filter={`url(#${ridgeBlurFilterId})`}
          />

          {/* Subtle warm rim bounce along the edge next to the red backing */}
          <path
            d={FOLD_SPINE}
            stroke="#334155"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
        </g>

        {/* Crisp lit edge along the top-left side of the curled flap */}
        <path
          d={FLAP_LIT_RIM}
          stroke="#ffffff"
          strokeOpacity="0.9"
          strokeWidth="1.1"
          fill="none"
        />
      </svg>
    </div>
  );
}
