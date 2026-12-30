import React from 'react';

export const GLMonogram: React.FC<{ variant?: 'emerald' | 'dark' }> = ({ variant = 'emerald' }) => (
  <span
    aria-hidden="true"
    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-serif-editorial text-sm font-semibold tracking-tight text-white shadow-sm ${
      variant === 'emerald'
        ? 'emerald-cta-gloss border border-emerald-300/40'
        : 'border border-emerald-500/35 bg-[#12271B]'
    }`}
  >
    GL
  </span>
);

export const ChainLink3D: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 180 56"
    fill="none"
    className={`drop-shadow-[0_10px_18px_rgba(180,130,20,0.32)] ${className}`}
  >
    <defs>
      <linearGradient id="goldOuter" x1="0" y1="0" x2="180" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF6C4" />
        <stop offset="32%" stopColor="#E6B84C" />
        <stop offset="68%" stopColor="#C48A1A" />
        <stop offset="100%" stopColor="#F8DC81" />
      </linearGradient>
      <linearGradient id="goldShine" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect x="8" y="13" width="66" height="30" rx="15" stroke="url(#goldOuter)" strokeWidth="10" />
    <rect x="106" y="13" width="66" height="30" rx="15" stroke="url(#goldOuter)" strokeWidth="10" />
    <rect x="56" y="19" width="68" height="18" rx="9" fill="url(#goldOuter)" />
    <rect x="60" y="21" width="60" height="5" rx="2.5" fill="url(#goldShine)" />
    <path d="M22 18C28 14 48 14 58 18" stroke="#FFFBEB" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
    <path d="M122 18C128 14 148 14 158 18" stroke="#FFFBEB" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
  </svg>
);

export const Megaphone3D: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 220 200"
    fill="none"
    className={`drop-shadow-[0_20px_30px_rgba(6,78,59,0.28)] ${className}`}
  >
    <defs>
      <linearGradient id="mgGold" x1="20" y1="30" x2="170" y2="160" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF3B0" />
        <stop offset="45%" stopColor="#D9A84E" />
        <stop offset="100%" stopColor="#8A6118" />
      </linearGradient>
      <linearGradient id="mgEmerald" x1="70" y1="35" x2="165" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#34D399" stopOpacity="0.9" />
        <stop offset="50%" stopColor="#059669" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#064E3B" stopOpacity="0.95" />
      </linearGradient>
      <linearGradient id="mgConeInner" x1="120" y1="20" x2="190" y2="110" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#064E3B" />
        <stop offset="60%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#022C22" />
      </linearGradient>
    </defs>
    {/* Handle */}
    <path
      d="M72 118L94 114L108 171C110 179 104 186 96 186H86C79 186 73 181 72 174L68 124C68 121 70 119 72 118Z"
      fill="url(#mgGold)"
    />
    <rect x="78" y="130" width="12" height="44" rx="5" fill="#FFFBEB" opacity="0.28" transform="rotate(-12 78 130)" />
    {/* Rear cap */}
    <ellipse cx="42" cy="112" rx="16" ry="24" transform="rotate(-18 42 112)" fill="url(#mgGold)" />
    {/* Emerald glass body */}
    <path
      d="M44 92L134 26L172 112L58 132Z"
      fill="url(#mgEmerald)"
      stroke="#A7F3D0"
      strokeWidth="2"
      strokeOpacity="0.6"
    />
    {/* Metallic gold collars */}
    <path d="M52 86L68 131" stroke="url(#mgGold)" strokeWidth="14" strokeLinecap="round" />
    {/* Cone rim */}
    <ellipse
      cx="154"
      cy="69"
      rx="26"
      ry="49"
      transform="rotate(-22 154 69)"
      fill="url(#mgConeInner)"
      stroke="url(#mgGold)"
      strokeWidth="10"
    />
    <ellipse
      cx="150"
      cy="70"
      rx="9"
      ry="17"
      transform="rotate(-22 150 70)"
      fill="url(#mgGold)"
    />
    {/* Glass highlight */}
    <path d="M68 88L128 45" stroke="#ECFDF5" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
    {/* Trigger */}
    <path d="M100 123L110 144L122 138L114 119Z" fill="url(#mgGold)" />
  </svg>
);

export const FountainPen3D: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 120 120"
    fill="none"
    className={`drop-shadow-[0_14px_20px_rgba(17,24,19,0.28)] ${className}`}
  >
    <defs>
      <linearGradient id="penBody" x1="20" y1="90" x2="105" y2="15" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#064E3B" />
        <stop offset="50%" stopColor="#0B2E1E" />
        <stop offset="100%" stopColor="#05130C" />
      </linearGradient>
      <linearGradient id="penGold" x1="15" y1="100" x2="90" y2="25" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF3B0" />
        <stop offset="55%" stopColor="#D4A43C" />
        <stop offset="100%" stopColor="#8F6314" />
      </linearGradient>
    </defs>
    {/* Pen barrel */}
    <path d="M36 72L90 18C94 14 101 14 104 18C107 22 107 28 103 32L49 86L36 72Z" fill="url(#penBody)" />
    {/* Specular streak */}
    <path d="M44 70L92 22" stroke="#6EE7B7" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
    {/* Gold band & clip */}
    <path d="M34 74L48 88" stroke="url(#penGold)" strokeWidth="7" strokeLinecap="round" />
    <path d="M62 46L76 60" stroke="url(#penGold)" strokeWidth="4" strokeLinecap="round" />
    <path d="M76 32L96 14" stroke="url(#penGold)" strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />
    {/* Nib */}
    <path d="M33 75L14 106L46 88L33 75Z" fill="url(#penGold)" />
    <path d="M29 88L14 106" stroke="#3F2D07" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="31" cy="87" r="2.2" fill="#3F2D07" />
  </svg>
);

export const AnalyticsGlass3D: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 180 180"
    fill="none"
    className={`drop-shadow-[0_22px_30px_rgba(6,78,59,0.28)] ${className}`}
  >
    <defs>
      <linearGradient id="glassTile" x1="20" y1="20" x2="160" y2="160" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.88" />
        <stop offset="50%" stopColor="#059669" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#064E3B" stopOpacity="0.92" />
      </linearGradient>
      <linearGradient id="barGloss" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#A7F3D0" />
      </linearGradient>
      <linearGradient id="arrowGold" x1="30" y1="120" x2="150" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="48%" stopColor="#FDE68A" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
    </defs>
    {/* Depth back slab */}
    <rect
      x="30"
      y="24"
      width="124"
      height="124"
      rx="26"
      transform="rotate(-8 92 86)"
      fill="#022C22"
      opacity="0.35"
    />
    {/* Front translucent glass tile */}
    <rect
      x="24"
      y="28"
      width="126"
      height="126"
      rx="26"
      transform="rotate(-10 87 91)"
      fill="url(#glassTile)"
      stroke="#ECFDF5"
      strokeWidth="3"
      strokeOpacity="0.72"
    />
    {/* Inner glossy bars */}
    <g transform="rotate(-10 87 91)">
      <rect x="44" y="100" width="20" height="36" rx="5" fill="url(#barGloss)" opacity="0.95" />
      <rect x="76" y="80" width="20" height="56" rx="5" fill="url(#barGloss)" opacity="0.95" />
      <rect x="108" y="56" width="20" height="80" rx="5" fill="url(#barGloss)" opacity="0.95" />
      {/* Gold upward arrow */}
      <path
        d="M32 108C58 96 86 78 122 44"
        stroke="url(#arrowGold)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M104 42L126 40L122 62"
        stroke="url(#arrowGold)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35 104C58 94 84 77 118 46"
        stroke="#FFFBEB"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.85"
      />
    </g>
  </svg>
);

export const FooterMascot: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 360 320"
    fill="none"
    className="h-auto w-full max-w-[330px] select-none"
  >
    {/* Paper tear burst */}
    <path
      d="M72 222L36 184L98 168L92 104L142 134L174 70L208 134L274 96L264 166L324 190L270 232L292 292L218 270L178 308L142 266L68 286L90 230Z"
      fill="#FFFFFF"
    />
    <path
      d="M108 214L84 190L124 176L120 132L152 152L176 110L198 152L242 128L236 178L278 194L240 224L254 266L208 248L178 276L154 246L106 260L120 220Z"
      fill="#0B120E"
    />
    {/* Floating emerald geometric cubes & sparkles */}
    <g>
      <polygon points="58,108 78,96 96,108 76,120" fill="#22C55E" />
      <polygon points="58,108 76,120 76,142 58,130" fill="#065F2B" />
      <polygon points="76,120 96,108 96,130 76,142" fill="#FFFFFF" />
      <polygon points="274,230 294,218 310,230 290,242" fill="#22C55E" />
      <polygon points="274,230 290,242 290,262 274,250" fill="#065F2B" />
      <polygon points="290,242 310,230 310,250 290,262" fill="#FFFFFF" />
      <path d="M124 72L128 84L140 88L128 92L124 104L120 92L108 88L120 84Z" fill="#FFFFFF" />
      <path d="M248 64L251 74L261 77L251 80L248 90L245 80L235 77L245 74Z" fill="#FFFFFF" />
      <path d="M312 132L315 140L323 143L315 146L312 154L309 146L301 143L309 140Z" fill="#22C55E" />
    </g>
    {/* Cute emerald hand mascot */}
    <g>
      {/* Left leg & shoe */}
      <path d="M148 228C136 244 128 258 122 270" stroke="#0B120E" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="116" cy="276" rx="18" ry="11" fill="#1F2923" stroke="#0B120E" strokeWidth="4" />
      {/* Right leg & shoe */}
      <path d="M204 226C216 244 222 258 226 270" stroke="#0B120E" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="232" cy="276" rx="18" ry="11" fill="#1F2923" stroke="#0B120E" strokeWidth="4" />
      {/* Fingers */}
      <rect x="132" y="64" width="22" height="72" rx="11" transform="rotate(-10 143 100)" fill="#22C55E" stroke="#0B120E" strokeWidth="4.5" />
      <rect x="158" y="48" width="23" height="80" rx="11.5" fill="#22C55E" stroke="#0B120E" strokeWidth="4.5" />
      <rect x="184" y="54" width="22" height="78" rx="11" transform="rotate(6 195 93)" fill="#22C55E" stroke="#0B120E" strokeWidth="4.5" />
      <rect x="208" y="72" width="20" height="66" rx="10" transform="rotate(14 218 105)" fill="#22C55E" stroke="#0B120E" strokeWidth="4.5" />
      {/* Thumb waving */}
      <ellipse cx="112" cy="150" rx="26" ry="13" transform="rotate(26 112 150)" fill="#22C55E" stroke="#0B120E" strokeWidth="4.5" />
      {/* Palm body */}
      <rect x="122" y="108" width="108" height="106" rx="44" fill="#22C55E" stroke="#0B120E" strokeWidth="4.5" />
      {/* White wrist cuff */}
      <path d="M132 198C152 216 198 216 220 198L224 218C202 238 152 238 128 218Z" fill="#FFFFFF" stroke="#0B120E" strokeWidth="4.5" />
      {/* Eyes */}
      <ellipse cx="160" cy="144" rx="8" ry="13" fill="#0B120E" />
      <ellipse cx="192" cy="144" rx="8" ry="13" fill="#0B120E" />
      <circle cx="158" cy="139" r="3" fill="#FFFFFF" />
      <circle cx="190" cy="139" r="3" fill="#FFFFFF" />
      {/* Smile */}
      <path d="M150 166C162 192 190 192 204 166C188 172 166 172 150 166Z" fill="#0B120E" />
      <path d="M168 181C174 186 180 186 186 181C182 177 172 177 168 181Z" fill="#4ADE80" />
    </g>
  </svg>
);
