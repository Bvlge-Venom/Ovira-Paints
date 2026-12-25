import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

interface OviraLogoProps {
  /** Height in pixels; width scales proportionally to preserve the exact aspect ratio. */
  height?: number;
  /** Place the official logo on a clean white plate when used on dark backgrounds. */
  onDark?: boolean;
  className?: string;
}

/**
 * Renders the official Ovira PAINTS logo without distortion or recolouring.
 * When placed on dark backgrounds (`onDark`), it mounts inside a clean white surface
 * so the original deep indigo wordmark and magenta/orchid splash stay unaltered.
 */
export const OviraLogo: React.FC<OviraLogoProps> = ({
  height = 40,
  onDark = false,
  className = '',
}) => {
  const aspectWidth = Math.round(height * 2.55);

  const logoGraphic = BRAND_CONFIG.logoUrl ? (
    <img
      src={BRAND_CONFIG.logoUrl}
      alt="OVIRA PAINTS"
      style={{ height: `${height}px`, width: 'auto' }}
      className="block object-contain select-none"
      referrerPolicy="no-referrer"
    />
  ) : (
    <svg
      width={aspectWidth}
      height={height}
      viewBox="0 0 260 102"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Ovira Paints"
      className="block select-none shrink-0"
    >
      {/* O ring — deep indigo matching official brand mark */}
      <circle
        cx="41"
        cy="47"
        r="24.5"
        stroke="#1A1046"
        strokeWidth="10.5"
      />

      {/* Signature layered paint swirl hugging the left arc of the O */}
      {/* Outer deep violet splash tail */}
      <path
        d="M41.5 71.2C26.2 76.2 10.6 68.4 7.8 53.2C5.2 38.8 14.4 23.6 28.8 19.6C31.2 18.9 33.4 20.6 33.0 23.0C32.4 26.8 29.2 29.0 26.0 30.8C17.8 35.4 15.0 46.8 20.0 54.4C24.2 60.8 32.8 63.2 40.4 61.6C44.8 60.6 47.6 65.4 45.2 68.8C44.2 70.2 42.9 70.8 41.5 71.2Z"
        fill="#8E2B9A"
      />
      {/* Mid plum curling inner stroke */}
      <path
        d="M27.6 23.4C20.2 28.0 16.4 36.2 17.8 44.2C18.2 46.5 21.0 47.2 22.4 45.4C24.8 42.4 26.2 37.8 28.4 33.8C30.2 30.5 31.8 26.4 29.6 23.6C29.0 22.9 28.2 23.0 27.6 23.4Z"
        fill="#621B77"
      />
      {/* Bright magenta paint stroke highlight */}
      <path
        d="M19.8 33.4C14.8 40.4 15.2 50.6 21.4 56.6C24.8 59.8 29.6 60.4 32.2 58.6C34.2 57.2 33.8 54.0 31.2 52.8C25.2 50.0 22.8 42.4 24.4 35.4C25.0 32.8 21.4 31.2 19.8 33.4Z"
        fill="#EC008C"
      />
      {/* Outer lighter orchid flourish */}
      <path
        d="M14.2 49.0C14.6 58.8 22.0 67.6 31.8 69.8C36.6 70.9 42.4 70.2 44.8 66.8C46.0 65.1 45.0 62.8 43.0 62.8C39.2 62.8 35.2 64.0 30.8 62.8C22.8 60.6 18.2 53.8 16.8 48.2C16.2 46.0 14.1 46.6 14.2 49.0Z"
        fill="#9B38A8"
      />

      {/* "vira" wordmark matching geometric rounded proportions */}
      <text
        x="73"
        y="68"
        fill="#1A1046"
        fontFamily="'Plus Jakarta Sans', 'Arial Rounded MT Bold', system-ui, sans-serif"
        fontSize="62"
        fontWeight="700"
        letterSpacing="-2"
      >
        vira
      </text>

      {/* TM mark */}
      <text
        x="227"
        y="27"
        fill="#1A1046"
        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.4"
      >
        TM
      </text>

      {/* "PAINTS" wide-tracked submark aligned beneath "vira" */}
      <text
        x="119"
        y="93"
        fill="#1A1046"
        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
        fontSize="20"
        fontWeight="500"
        letterSpacing="5.6"
      >
        PAINTS
      </text>
    </svg>
  );

  if (onDark) {
    return (
      <span
        className={`inline-flex items-center bg-white rounded-md px-3 py-1.5 shadow-sm ${className}`}
      >
        {logoGraphic}
      </span>
    );
  }

  return <span className={`inline-flex items-center ${className}`}>{logoGraphic}</span>;
};
