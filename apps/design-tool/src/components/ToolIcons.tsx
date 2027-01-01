import React from 'react';
import { ToolId } from '../types/quiz';

interface ToolIconProps {
  toolId: ToolId;
  size?: number;
  className?: string;
}

export const ToolIcon: React.FC<ToolIconProps> = ({
  toolId,
  size = 64,
  className = '',
}) => {
  switch (toolId) {
    case 'undo':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Dashed Ghost History Path */}
          <path
            d="M57 52C57 38 47 28 33 28H24"
            stroke="#BFDBFE"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="4 5"
          />
          {/* Main Undo Curved Vector Arrow */}
          <path
            d="M20 30H45C54.9411 30 63 38.0589 63 48C63 57.9411 54.9411 66 45 66H32"
            stroke="#111827"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M31 18L18 30L31 42"
            stroke="#0D99FF"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Anchor Point Nodes */}
          <rect
            x="28"
            y="62"
            width="8"
            height="8"
            rx="1.5"
            fill="#FFFFFF"
            stroke="#0D99FF"
            strokeWidth="2.5"
          />
          <circle cx="63" cy="48" r="4" fill="#FFFFFF" stroke="#0D99FF" strokeWidth="2.5" />
        </svg>
      );

    case 'pen':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Bezier Curve & Handle Line */}
          <path
            d="M12 62C12 36 28 18 66 18"
            stroke="#D8B4FE"
            strokeWidth="2.5"
            strokeDasharray="4 4"
          />
          <line x1="16" y1="22" x2="64" y2="22" stroke="#0D99FF" strokeWidth="2" />
          <circle cx="16" cy="22" r="3.5" fill="#FFFFFF" stroke="#0D99FF" strokeWidth="2" />
          <circle cx="64" cy="22" r="3.5" fill="#FFFFFF" stroke="#0D99FF" strokeWidth="2" />
          <rect
            x="36"
            y="18"
            width="8"
            height="8"
            fill="#0D99FF"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />

          {/* Classic Vector Pen Nib */}
          <path
            d="M40 24L57 52L48 61H32L23 52L40 24Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M40 24L40 46"
            stroke="#111827"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="40" cy="48" r="4.5" fill="#A259FF" stroke="#111827" strokeWidth="2.5" />
          <rect
            x="29"
            y="61"
            width="22"
            height="8"
            rx="2"
            fill="#111827"
          />
        </svg>
      );

    case 'eyedropper':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Sampled Color Swatch Ring */}
          <circle cx="22" cy="58" r="10" fill="#E7FBF3" stroke="#0ACF83" strokeWidth="2.5" />
          <path
            d="M22 52C22 52 17 57.5 17 60.2C17 62.9 19.2 65 22 65C24.8 65 27 62.9 27 60.2C27 57.5 22 52 22 52Z"
            fill="#0ACF83"
          />

          {/* Eyedropper Glass Pipette Body */}
          <path
            d="M44 26L54 36L31 59L21 59L21 49L44 26Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Sampled Liquid inside Pipette */}
          <path
            d="M35 39L41 45L29 57H23V51L35 39Z"
            fill="#0ACF83"
            fillOpacity="0.35"
          />
          {/* Collar */}
          <path
            d="M39 21L59 41"
            stroke="#111827"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Rubber Bulb */}
          <path
            d="M47 23L55 15C58.3 11.7 63.7 11.7 67 15C70.3 18.3 70.3 23.7 67 27L59 35L47 23Z"
            fill="#111827"
          />
          {/* Highlight */}
          <path
            d="M57 19L62 14"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'duplicate':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Layer 4 (Bottom) */}
          <path
            d="M40 53L66 42L40 31L14 42L40 53Z"
            fill="#FFF1E8"
            stroke="#FF5C00"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Layer 3 */}
          <path
            d="M40 65L66 54L40 43L14 54L40 65Z"
            fill="#F3F4F6"
            stroke="#9CA3AF"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Layer 2 (Middle) */}
          <path
            d="M40 52L66 41L40 30L14 41L40 52Z"
            fill="#FFFFFF"
            stroke="#4B5563"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Layer 1 (Top Active Layer) */}
          <path
            d="M40 39L66 28L40 17L14 28L40 39Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Copy Badge */}
          <circle cx="59" cy="21" r="10" fill="#FF5C00" stroke="#FFFFFF" strokeWidth="2.5" />
          <path
            d="M59 16.5V25.5M54.5 21H63.5"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'magic_wand':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Wand Stick */}
          <path
            d="M18 62L49 31"
            stroke="#111827"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M41 39L49 31"
            stroke="#FF5C00"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Burst Rays around Tip */}
          <path
            d="M52 12V20M52 38V44M36 28H42M62 28H68M41 17L45 21M60 36L64 40M63 17L59 21"
            stroke="#0D99FF"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Geometric Vector Selection Diamond at Tip */}
          <path
            d="M52 21L55 25L59 28L55 31L52 35L49 31L45 28L49 25L52 21Z"
            fill="#FF5C00"
            stroke="#111827"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Marching Ants Corner */}
          <rect
            x="16"
            y="18"
            width="14"
            height="14"
            rx="2"
            stroke="#9CA3AF"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
        </svg>
      );

    case 'save':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Floppy Outer Chassis */}
          <path
            d="M16 20C16 17.7909 17.7909 16 20 16H53L64 27V60C64 62.2091 62.2091 64 60 64H20C17.7909 64 16 62.2091 16 60V20Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Metal Shutter Top */}
          <path
            d="M27 16H51V32C51 33.1046 50.1046 34 49 34H29C27.8954 34 27 33.1046 27 32V16Z"
            fill="#EBF6FF"
            stroke="#111827"
            strokeWidth="3"
          />
          <rect x="41" y="20" width="5" height="9" rx="1" fill="#0D99FF" />
          {/* Bottom Label Card */}
          <rect
            x="24"
            y="43"
            width="32"
            height="21"
            rx="2"
            fill="#F9FAFB"
            stroke="#111827"
            strokeWidth="3"
          />
          {/* Saved Check Badge */}
          <circle cx="58" cy="58" r="10" fill="#0ACF83" stroke="#FFFFFF" strokeWidth="2.5" />
          <path
            d="M53.5 58L56.7 61.2L62.8 55"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'crop':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Rule of Thirds Grid Inside Crop Area */}
          <rect x="26" y="26" width="28" height="28" fill="#EBF6FF" />
          <line x1="35.3" y1="26" x2="35.3" y2="54" stroke="#93C5FD" strokeWidth="1.5" />
          <line x1="44.7" y1="26" x2="44.7" y2="54" stroke="#93C5FD" strokeWidth="1.5" />
          <line x1="26" y1="35.3" x2="54" y2="35.3" stroke="#93C5FD" strokeWidth="1.5" />
          <line x1="26" y1="44.7" x2="54" y2="44.7" stroke="#93C5FD" strokeWidth="1.5" />

          {/* Interlocking Crop Brackets */}
          <path
            d="M26 14V54H66"
            stroke="#111827"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 26H54V66"
            stroke="#111827"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Precision Diagonal Cut */}
          <line
            x1="54"
            y1="26"
            x2="65"
            y2="15"
            stroke="#0D99FF"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Corner Anchor Squares */}
          <rect x="22" y="22" width="8" height="8" fill="#FFFFFF" stroke="#0D99FF" strokeWidth="2.5" />
          <rect x="50" y="50" width="8" height="8" fill="#FFFFFF" stroke="#0D99FF" strokeWidth="2.5" />
        </svg>
      );

    case 'blur':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Soft Concentric Blur Halos */}
          <circle cx="40" cy="46" r="24" fill="#0ACF83" fillOpacity="0.14" />
          <circle cx="40" cy="46" r="17" fill="#0D99FF" fillOpacity="0.18" />
          {/* Classic Blur Water Droplet */}
          <path
            d="M40 15C40 15 20 38.2 20 49.5C20 60.2696 28.9543 68 40 68C51.0457 68 60 60.2696 60 49.5C60 38.2 40 15 40 15Z"
            fill="#FFFFFF"
            fillOpacity="0.92"
            stroke="#111827"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Inner Soft Blend Crescent */}
          <path
            d="M40 24C40 24 27 40.5 27 49.5C27 56.4 32.8 61.5 40 61.5C47.2 61.5 53 56.4 53 49.5C53 40.5 40 24 40 24Z"
            fill="#0ACF83"
            fillOpacity="0.28"
          />
          {/* Gloss Arc */}
          <path
            d="M31 49C31 53.5 34.2 57 38.5 57.5"
            stroke="#0ACF83"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};
