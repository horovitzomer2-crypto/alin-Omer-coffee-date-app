import { useId } from "react";

/** @typedef {{ variant?: 'cream' | 'peach', className?: string, size?: 'normal' | 'small' }} MoonProps */

export function MoonIllustration({ variant = "cream", className = "", size = "normal" }) {
  const uid = useId().replace(/:/g, "");
  const isPeach = variant === "peach";
  const fillTop = isPeach ? "#f5ddd0" : "#f7efe3";
  const fill = isPeach ? "#eec4ad" : "#e8dcc8";
  const crater = isPeach ? "#ddb89a" : "#d8cbb8";
  const height = size === "small" ? 56 : 70;

  return (
    <div className={`moon-surface ${variant} ${size} ${className}`} aria-hidden>
      <svg viewBox="0 0 220 72" width="100%" height={height} preserveAspectRatio="none">
        <defs>
          <radialGradient id={`${uid}-moonGrad`} cx="50%" cy="35%">
            <stop offset="0%" stopColor={fillTop} />
            <stop offset="100%" stopColor={fill} />
          </radialGradient>
        </defs>
        <ellipse cx="110" cy="54" rx="106" ry="28" fill="#1a1512" opacity="0.06" />
        <ellipse cx="110" cy="50" rx="104" ry="26" fill={`url(#${uid}-moonGrad)`} stroke="#1f1916" strokeWidth="1.3" opacity="0.35" />
        <ellipse cx="110" cy="46" rx="96" ry="20" fill={fill} opacity="0.45" />
        <ellipse cx="52" cy="44" rx="16" ry="7" fill={crater} fillOpacity="0.5" stroke="#1f1916" strokeWidth="0.6" strokeOpacity="0.2" />
        <ellipse cx="128" cy="48" rx="12" ry="6" fill={crater} opacity="0.45" />
        <ellipse cx="92" cy="40" rx="9" ry="4.5" fill={crater} opacity="0.4" />
        <ellipse cx="162" cy="42" rx="14" ry="6" fill={crater} opacity="0.42" />
        <ellipse cx="38" cy="50" rx="7" ry="3.5" fill={crater} opacity="0.35" />
        <ellipse cx="178" cy="46" rx="9" ry="4" fill={crater} opacity="0.32" />
      </svg>
    </div>
  );
}

export function CafeTableIllustration({ className = "", width = 148, showSteam = false, uid = "table" }) {
  return (
    <svg viewBox="0 0 160 110" width={width} height={width * 0.69} className={className} aria-hidden>
      <defs>
        <radialGradient id={`${uid}-woodTop`} cx="50%" cy="38%">
          <stop offset="0%" stopColor="#c4956a" />
          <stop offset="100%" stopColor="#8b5e3c" />
        </radialGradient>
      </defs>
      <ellipse cx="80" cy="78" rx="62" ry="10" fill="#1a1512" opacity="0.07" />
      <ellipse cx="80" cy="68" rx="62" ry="24" fill={`url(#${uid}-woodTop)`} stroke="#1f1916" strokeWidth="1.5" />
      <ellipse cx="80" cy="63" rx="58" ry="22" fill="#a87850" stroke="#1f1916" strokeWidth="0.8" opacity="0.5" />
      <path d="M28 64 Q80 58 132 64" stroke="#6b4428" strokeWidth="0.7" opacity="0.35" fill="none" />
      <rect x="72" y="76" width="6" height="22" fill="#6b4428" stroke="#1f1916" strokeWidth="0.8" rx="1" />
      <rect x="82" y="76" width="6" height="22" fill="#6b4428" stroke="#1f1916" strokeWidth="0.8" rx="1" />
      <path d="M78 52 Q80 48 82 52 L81 58 Q80 60 79 58 Z" fill="#eec4ad" stroke="#1f1916" strokeWidth="0.8" />
      <circle cx="80" cy="47" r="3" fill="#d4845f" opacity="0.6" />
      <g transform="translate(32, 36)">
        <rect x="0" y="12" width="22" height="20" rx="5" fill="#faf7f2" stroke="#1f1916" strokeWidth="1.2" />
        <path d="M22 16 Q30 16 30 26 Q30 34 22 34" fill="none" stroke="#1f1916" strokeWidth="1.1" />
        <ellipse cx="11" cy="14" rx="10" ry="4" fill="#5c3d28" opacity="0.65" />
        {showSteam && (
          <>
            <path d="M8 6 Q11 2 14 6" fill="none" stroke="#1f1916" strokeWidth="0.7" opacity="0.3" />
            <path d="M11 4 L11 0" fill="none" stroke="#1f1916" strokeWidth="0.6" opacity="0.25" />
          </>
        )}
      </g>
      <g transform="translate(106, 36)">
        <rect x="0" y="12" width="22" height="20" rx="5" fill="#faf7f2" stroke="#1f1916" strokeWidth="1.2" />
        <path d="M22 16 Q30 16 30 26 Q30 34 22 34" fill="none" stroke="#1f1916" strokeWidth="1.1" />
        <ellipse cx="11" cy="14" rx="10" ry="4" fill="#5c3d28" opacity="0.65" />
        {showSteam && <path d="M8 6 Q11 2 14 6" fill="none" stroke="#1f1916" strokeWidth="0.7" opacity="0.3" />}
      </g>
    </svg>
  );
}

export function CoffeeShopIllustration({ className = "" }) {
  return (
    <svg viewBox="0 0 340 180" width="100%" height="auto" className={className} preserveAspectRatio="xMidYMax meet" aria-hidden>
      <defs>
        <linearGradient id="shopSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#faf3e8" />
          <stop offset="50%" stopColor="#f0c8a8" />
          <stop offset="100%" stopColor="#e8a882" />
        </linearGradient>
        <linearGradient id="shopWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8e8dc" />
          <stop offset="100%" stopColor="#ddb898" />
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#f5d878" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#f5c878" stopOpacity="0.1" />
        </radialGradient>
      </defs>
      <rect width="340" height="180" fill="url(#shopSky)" rx="12" />
      <path d="M8 42 Q170 28 332 42" stroke="#1f1916" strokeWidth="0.8" opacity="0.15" fill="none" />
      {[40, 90, 140, 200, 260, 310].map((x, i) => (
        <circle key={x} cx={x} cy={46 + (i % 2) * 4} r="3" fill="#f5d878" opacity="0.72" />
      ))}
      <path d="M188 58 L332 58 L328 72 L192 72 Z" fill="#d4845f" opacity="0.55" stroke="#1f1916" strokeWidth="1" />
      <rect x="200" y="58" width="118" height="112" fill="url(#shopWall)" stroke="#1f1916" strokeWidth="1.2" rx="4" />
      <circle cx="248" cy="78" r="18" fill="url(#lampGlow)" />
      <circle cx="248" cy="78" r="8" fill="#f5d878" opacity="0.8" stroke="#1f1916" strokeWidth="0.6" />
      <rect x="212" y="68" width="32" height="28" fill="#faf3e8" stroke="#1f1916" strokeWidth="0.8" rx="2" opacity="0.9" />
      <rect x="272" y="68" width="32" height="28" fill="#faf3e8" stroke="#1f1916" strokeWidth="0.8" rx="2" opacity="0.85" />
      <rect x="238" y="102" width="44" height="58" fill="#3d2a1e" opacity="0.55" stroke="#1f1916" strokeWidth="0.8" rx="2" />
      <g transform="translate(168, 108) rotate(-9)">
        <rect x="0" y="0" width="48" height="36" fill="#2a2520" rx="3" stroke="#1f1916" strokeWidth="0.8" />
        <text x="24" y="10" textAnchor="middle" fill="#f5e6d3" fontSize="4.2" fontFamily="Courier New, monospace">COFFEE</text>
        <text x="24" y="18" textAnchor="middle" fill="#f5e6d3" fontSize="3.6" fontFamily="Courier New, monospace">GOOD MUSIC</text>
        <text x="24" y="26" textAnchor="middle" fill="#f5e6d3" fontSize="3.6" fontFamily="Courier New, monospace">GOOD PEOPLE</text>
      </g>
      <ellipse cx="196" cy="158" rx="10" ry="6" fill="#8a6a50" opacity="0.5" />
      <path d="M196 152 Q188 140 192 128 Q196 138 196 152" fill="#5a7840" stroke="#1f1916" strokeWidth="0.6" />
      <path d="M0 168 Q85 160 170 165 T340 168" stroke="#1f1916" strokeWidth="0.6" opacity="0.1" fill="none" />
    </svg>
  );
}
