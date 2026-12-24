import React from "react";

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function BrandLogo({
  className = "h-9 w-9",
  showWordmark = true,
}: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Precision Geometric M-Prism Emblem (Filled architectural facets, zero stick-lines) */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="mbBgGrad"
            x1="0"
            y1="0"
            x2="44"
            y2="44"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0F3D2E" />
            <stop offset="100%" stopColor="#0D7A56" />
          </linearGradient>
          <linearGradient
            id="mbRibbonAccent"
            x1="14"
            y1="11"
            x2="32"
            y2="33"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#6EE7B7" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
        </defs>

        {/* Squircle Base with Subtle Inner Hairline */}
        <rect width="44" height="44" rx="12" fill="url(#mbBgGrad)" />
        <rect
          x="1"
          y="1"
          width="42"
          height="42"
          rx="11"
          stroke="#FFFFFF"
          strokeOpacity="0.14"
        />

        {/* Left Vertical Pillar + Angled Wing of M */}
        <path
          d="M10 32V13.5C10 12.6716 10.6716 12 11.5 12H15.2C15.75 12 16.26 12.29 16.53 12.77L22 22.4L18.8 27.6L15 21V32H10Z"
          fill="#F6FBF8"
        />

        {/* Right Luminous Mint Ribbon Wing + Pillar of M */}
        <path
          d="M34 32V13.5C34 12.6716 33.3284 12 32.5 12H28.8C28.25 12 27.74 12.29 27.47 12.77L19.4 26.8L22.3 31.6L29 20.2V32H34Z"
          fill="url(#mbRibbonAccent)"
        />

        {/* Signature Geometric Apex Dot */}
        <circle cx="34.5" cy="9" r="2" fill="#A7F3D0" />
      </svg>

      {showWordmark && (
        <span className="flex items-center gap-1.5">
          <span className="text-base font-extrabold tracking-[0.14em] text-main uppercase sm:text-lg">
            MEHVISH
          </span>
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full border-2 border-accent"
          />
        </span>
      )}
    </span>
  );
}
