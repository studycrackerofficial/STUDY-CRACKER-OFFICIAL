import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showTagline?: boolean;
  showSubtitle?: boolean;
  variant?: "light" | "dark";
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = "md",
  showTagline = true,
  showSubtitle = false,
  variant = "light",
  className = "",
}) => {
  const iconDimensions = {
    sm: 36,
    md: 48,
    lg: 64,
    xl: 84,
  }[size];

  const titleSizes = {
    sm: "text-lg",
    md: "text-xl sm:text-2xl",
    lg: "text-2xl sm:text-3xl",
    xl: "text-3xl sm:text-4xl",
  }[size];

  const isDark = variant === "dark";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* High-Precision SVG Emblem based on Study Cracker Brand Logo */}
      <svg
        width={iconDimensions}
        height={iconDimensions}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 hover:scale-105"
        aria-label="Study Cracker Official Logo"
      >
        <defs>
          {/* Orbital Gradient */}
          <linearGradient id="scOrbitGrad" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0066FF" />
            <stop offset="45%" stopColor="#00C0FF" />
            <stop offset="65%" stopColor="#FF9900" />
            <stop offset="100%" stopColor="#FF5500" />
          </linearGradient>

          {/* Left Book Page Gradient (Electric Blue) */}
          <linearGradient id="scBluePage" x1="40" y1="120" x2="95" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0055FF" />
            <stop offset="50%" stopColor="#0088FF" />
            <stop offset="100%" stopColor="#00B4D8" />
          </linearGradient>

          {/* Right Book Page Gradient (Orange / Flame) */}
          <linearGradient id="scOrangePage" x1="160" y1="120" x2="105" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF7A00" />
            <stop offset="50%" stopColor="#FF9500" />
            <stop offset="100%" stopColor="#FFBA08" />
          </linearGradient>

          {/* Cap Shield Gradient */}
          <linearGradient id="scCapGrad" x1="60" y1="35" x2="140" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0F2137" />
            <stop offset="100%" stopColor="#0A1128" />
          </linearGradient>

          {/* Shadow Filter */}
          <filter id="scGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#0066FF" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Outer Circular Glow / Background Base */}
        <circle cx="100" cy="100" r="92" className={isDark ? "fill-[#081226]" : "fill-white dark:fill-[#081226] transition-colors"} fill={isDark ? "#081226" : "#FFFFFF"} />

        {/* Orbital Ring Arc */}
        <circle
          cx="100"
          cy="100"
          r="86"
          stroke="url(#scOrbitGrad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="420 80"
          transform="rotate(-25 100 100)"
        />

        {/* Orbit Small Spheres */}
        <circle cx="180" cy="80" r="4.5" fill="#FF7A00" />
        <circle cx="20" cy="120" r="4.5" fill="#0066FF" />
        <circle cx="150" cy="165" r="3" fill="#FFB703" />

        {/* Sparkle 4-point Stars */}
        <path
          d="M 165 45 Q 165 52 172 52 Q 165 52 165 59 Q 165 52 158 52 Q 165 52 165 45 Z"
          fill="#FFB703"
        />
        <path
          d="M 35 60 Q 35 65 40 65 Q 35 65 35 70 Q 35 65 30 65 Q 35 65 35 60 Z"
          fill="#00B4D8"
        />

        {/* --- Open Book at Bottom --- */}
        {/* Left Page (Electric Blue) */}
        <path
          d="M 98 142 C 75 132 45 138 35 156 C 55 146 80 148 98 162 Z"
          fill="url(#scBluePage)"
        />
        <path
          d="M 98 128 C 72 118 42 124 32 142 C 52 132 78 134 98 148 Z"
          fill="#0077FE"
          opacity="0.9"
        />
        <path
          d="M 98 114 C 70 104 40 110 30 128 C 50 118 76 120 98 134 Z"
          fill="#0052CC"
        />

        {/* Right Page (Sunburst Orange) */}
        <path
          d="M 102 142 C 125 132 155 138 165 156 C 145 146 120 148 102 162 Z"
          fill="url(#scOrangePage)"
        />
        <path
          d="M 102 128 C 128 118 158 124 168 142 C 148 132 122 134 102 148 Z"
          fill="#FF8800"
          opacity="0.9"
        />
        <path
          d="M 102 114 C 130 104 160 110 170 128 C 150 118 124 120 102 134 Z"
          fill="#E65100"
        />

        {/* Book Center Spine / Sharp Pencil Nib */}
        <path d="M 95 110 L 105 110 L 100 166 Z" fill="#0B1B3D" />
        <path d="M 97 110 L 103 110 L 100 148 Z" fill="#FFB703" />
        <polygon points="98.5,156 101.5,156 100,166" fill="#0B1B3D" />

        {/* --- Graduation Cap (Mortarboard) on Top --- */}
        {/* Diamond Mortarboard Top */}
        <polygon
          points="100,34 158,54 100,74 42,54"
          fill="url(#scCapGrad)"
          stroke="#0066FF"
          strokeWidth="2"
        />

        {/* Cap Skull Base / Shield */}
        <path
          d="M 62 62 L 62 82 C 62 104 100 114 100 114 C 100 114 138 104 138 82 L 138 62 Z"
          fill="url(#scCapGrad)"
          stroke="#0066FF"
          strokeWidth="1.5"
        />

        {/* Tassel */}
        <path
          d="M 100 54 Q 152 56 156 82 L 156 94"
          stroke="#FFB703"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="156" cy="94" r="3" fill="#FFB703" />

        {/* Stylized White Emblem "S" in Center of Shield */}
        <path
          d="M 112 76 C 112 72 108 68 100 68 C 92 68 88 72 88 76 C 88 84 112 82 112 92 C 112 98 106 102 99 102 C 91 102 86 97 86 92 L 92 92 C 92 95 95 98 99 98 C 104 98 106 95 106 92 C 106 85 82 86 82 76 C 82 70 87 64 100 64 C 111 64 118 70 118 76 Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* Brand Typography */}
      <div>
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-black font-academic tracking-wider uppercase ${titleSizes} ${
            isDark ? "text-white" : "text-[#0B1B3D] dark:text-white"
          } transition-colors`}>
            STUDY{" "}
            <span className="text-[#0066FF] dark:text-blue-400">CRACKER</span>
          </span>
        </div>

        {showTagline && (
          <p className={`text-[11px] sm:text-xs font-script font-bold tracking-wide mt-0.5 ${
            isDark ? "text-[#FF9900]" : "text-[#E65100] dark:text-[#FF9900]"
          } transition-colors`}>
            "We Believe in trust. Not in Words...!!!"
          </p>
        )}

        {showSubtitle && (
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-slate-500 dark:text-slate-400">
              LEARN <span className="text-[#0066FF] dark:text-blue-400">•</span> PRACTICE <span className="text-[#FF7A00] dark:text-amber-400">•</span> SUCCEED
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
