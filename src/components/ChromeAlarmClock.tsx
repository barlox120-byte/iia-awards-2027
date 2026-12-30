import React from 'react';

interface ChromeAlarmClockProps {
  className?: string;
}

export const ChromeAlarmClock: React.FC<ChromeAlarmClockProps> = ({ className = '' }) => {
  const tickAngles = Array.from({ length: 60 }, (_, i) => i * 6);

  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Réveil compte à rebours"
      className={className}
    >
      <defs>
        {/* Outer chrome metallic bezel */}
        <linearGradient id="chromeRim" x1="35" y1="45" x2="235" y2="235" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="16%" stopColor="#B8C0CA" />
          <stop offset="32%" stopColor="#F5F7FA" />
          <stop offset="50%" stopColor="#5C6470" />
          <stop offset="68%" stopColor="#E6EBF0" />
          <stop offset="84%" stopColor="#3C434D" />
          <stop offset="100%" stopColor="#CFD6DE" />
        </linearGradient>

        {/* Inner brushed silver chamfer */}
        <linearGradient id="chromeInner" x1="210" y1="70" x2="70" y2="225" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#434B56" />
          <stop offset="28%" stopColor="#DFE5EC" />
          <stop offset="58%" stopColor="#858E99" />
          <stop offset="82%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#545C68" />
        </linearGradient>

        {/* Glossy twin bell gradient left */}
        <radialGradient id="bellLeft" cx="42%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="32%" stopColor="#D6DCE3" />
          <stop offset="66%" stopColor="#58616E" />
          <stop offset="100%" stopColor="#1F242C" />
        </radialGradient>

        {/* Glossy twin bell gradient right */}
        <radialGradient id="bellRight" cx="56%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#D8DEE6" />
          <stop offset="64%" stopColor="#4B5360" />
          <stop offset="100%" stopColor="#1A1F26" />
        </radialGradient>

        {/* Foot metallic cone */}
        <linearGradient id="footMetal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2D333B" />
          <stop offset="38%" stopColor="#F1F5F9" />
          <stop offset="65%" stopColor="#7B8491" />
          <stop offset="100%" stopColor="#232830" />
        </linearGradient>

        {/* Deep subtle dial face */}
        <radialGradient id="dialFace" cx="46%" cy="36%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="76%" stopColor="#F4F6F9" />
          <stop offset="100%" stopColor="#DCE2EA" />
        </radialGradient>

        {/* Curved glass sheen */}
        <linearGradient id="glassSheen" x1="55" y1="70" x2="215" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
          <stop offset="36%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.06" />
        </linearGradient>

        {/* Ground contact shadow */}
        <radialGradient id="contactShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.65" />
          <stop offset="60%" stopColor="#045E21" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#050807" stopOpacity="0" />
        </radialGradient>

        {/* Gold accent ring gradient */}
        <linearGradient id="goldAccentRing" x1="60" y1="60" x2="220" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE89E" />
          <stop offset="45%" stopColor="#F3B428" />
          <stop offset="100%" stopColor="#B87404" />
        </linearGradient>
      </defs>

      {/* Soft grounded shadow */}
      <ellipse cx="140" cy="256" rx="92" ry="12" fill="url(#contactShadow)" />

      {/* Rear twin legs */}
      <path d="M84 224 L69 253 C67 257 74 260 77 255 L97 229 Z" fill="url(#footMetal)" />
      <path d="M196 224 L211 253 C213 257 206 260 203 255 L183 229 Z" fill="url(#footMetal)" />

      {/* Top arch handle */}
      <path
        d="M84 68 C94 22 186 22 196 68"
        stroke="url(#chromeRim)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M86 67 C96 26 184 26 194 67"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Hammer stem + center striker */}
      <rect x="136.5" y="42" width="7" height="32" rx="3" fill="url(#footMetal)" />
      <ellipse cx="140" cy="40" rx="10" ry="7" fill="url(#goldAccentRing)" />

      {/* Left bell post & bell dome */}
      <g transform="rotate(-31 82 78)">
        <rect x="78" y="72" width="8" height="24" rx="2" fill="url(#footMetal)" />
        <path d="M40 78 C40 42 124 42 124 78 Z" fill="url(#bellLeft)" />
        <ellipse cx="82" cy="78" rx="42" ry="5.5" fill="#2A322E" />
        <path d="M53 60 C60 49 74 47 84 48" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.72" />
      </g>

      {/* Right bell post & bell dome */}
      <g transform="rotate(31 198 78)">
        <rect x="194" y="72" width="8" height="24" rx="2" fill="url(#footMetal)" />
        <path d="M156 78 C156 42 240 42 240 78 Z" fill="url(#bellRight)" />
        <ellipse cx="198" cy="78" rx="42" ry="5.5" fill="#1F2622" />
        <path d="M169 60 C176 49 190 47 200 48" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.72" />
      </g>

      {/* Outer casing body + gold trim ring */}
      <circle cx="144" cy="158" r="95" fill="#000000" opacity="0.35" />
      <circle cx="140" cy="154" r="94" fill="url(#chromeRim)" />
      <circle cx="140" cy="154" r="85" fill="url(#goldAccentRing)" />
      <circle cx="140" cy="154" r="78" fill="url(#dialFace)" />
      <circle cx="140" cy="154" r="78" stroke="#0B8E36" strokeWidth="1.2" strokeOpacity="0.4" />

      {/* Precision dial tick marks (skip quarter ticks where numerals sit) */}
      <g transform="translate(140 154)">
        {tickAngles.map((deg) => {
          if (deg % 90 === 0) return null;
          const isHour = deg % 30 === 0;
          return (
            <line
              key={deg}
              x1="0"
              y1={-72}
              x2="0"
              y2={isHour ? -61 : -67}
              stroke={isHour ? '#050807' : '#526058'}
              strokeWidth={isHour ? 2.6 : 1.2}
              strokeLinecap="round"
              transform={`rotate(${deg})`}
            />
          );
        })}
      </g>

      {/* Crisp clock numerals */}
      <text
        x="140"
        y="102"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#050807"
        fontSize="19"
        fontWeight="700"
        fontFamily="Bricolage Grotesque, system-ui, sans-serif"
      >
        12
      </text>
      <text
        x="140"
        y="206"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#050807"
        fontSize="19"
        fontWeight="700"
        fontFamily="Bricolage Grotesque, system-ui, sans-serif"
      >
        6
      </text>
      <text
        x="194"
        y="154"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#050807"
        fontSize="19"
        fontWeight="700"
        fontFamily="Bricolage Grotesque, system-ui, sans-serif"
      >
        3
      </text>
      <text
        x="86"
        y="154"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#050807"
        fontSize="19"
        fontWeight="700"
        fontFamily="Bricolage Grotesque, system-ui, sans-serif"
      >
        9
      </text>

      {/* Clock hands set at iconic 10:10 symmetry */}
      <g transform="translate(140 154)">
        {/* Drop shadow under hands */}
        <g opacity="0.16" transform="translate(2 3)">
          <line x1="0" y1="8" x2="-31" y2="-23" stroke="#000" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="0" y1="10" x2="36" y2="-38" stroke="#000" strokeWidth="4.2" strokeLinecap="round" />
        </g>
        {/* Hour hand */}
        <line x1="0" y1="8" x2="-31" y2="-23" stroke="#050807" strokeWidth="6.5" strokeLinecap="round" />
        {/* Minute hand */}
        <line x1="0" y1="10" x2="36" y2="-38" stroke="#050807" strokeWidth="4.2" strokeLinecap="round" />
        {/* Emerald-green second hand accent echoing the countdown ribbon */}
        <line x1="0" y1="15" x2="10" y2="-56" stroke="#0B8E36" strokeWidth="2.1" strokeLinecap="round" />
        {/* Center gold cap */}
        <circle cx="0" cy="0" r="6.5" fill="url(#goldAccentRing)" stroke="#050807" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="2.2" fill="#0B8E36" />
      </g>

      {/* Glossy curved glass reflection */}
      <path d="M72 154 A68 68 0 0 1 190 107 C160 120 112 145 72 178 Z" fill="url(#glassSheen)" />
    </svg>
  );
};
