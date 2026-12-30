import React from 'react';

export const GoldStar: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 1.8L14.95 8.55L22.2 9.2L16.72 14.02L18.36 21.14L12 17.34L5.64 21.14L7.28 14.02L1.8 9.2L9.05 8.55L12 1.8Z" />
  </svg>
);

export const GoldCurveAccent: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 420 96"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="iiaGoldCurveGrad" x1="0" y1="0" x2="420" y2="96" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F3B428" stopOpacity="0.1" />
        <stop offset="45%" stopColor="#F3B428" stopOpacity="1" />
        <stop offset="100%" stopColor="#C97D03" stopOpacity="0.55" />
      </linearGradient>
    </defs>
    <path
      d="M8 78C96 14 236 92 412 16"
      stroke="url(#iiaGoldCurveGrad)"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M42 90C128 36 264 98 408 38"
      stroke="#F3B428"
      strokeOpacity="0.55"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Discreet stylized geometric silhouette of the African continent for prestige backgrounds.
 */
export const AfricaSilhouette: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 280"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M98 16C116 14 142 18 162 28C178 36 184 52 192 66C202 84 222 86 229 102C236 118 220 132 212 146C204 160 202 182 192 198C182 214 168 232 154 252C146 263 136 268 128 262C118 254 114 234 108 214C102 196 98 178 90 162C82 146 62 144 46 136C30 128 22 110 24 92C26 72 38 56 54 44C68 32 82 18 98 16Z" />
    <path d="M214 196C222 194 228 202 224 214C220 226 212 232 208 226C204 220 206 198 214 196Z" />
  </svg>
);
