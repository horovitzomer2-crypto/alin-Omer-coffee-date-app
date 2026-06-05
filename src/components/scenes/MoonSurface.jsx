import { MoonIllustration } from "../illustrations/IllustrationAssets";

export function MoonSurface({ variant = "cream", className = "", size = "normal" }) {
  return <MoonIllustration variant={variant} className={className} size={size} />;
}

export function MiniPlanet({ className = "" }) {
  return (
    <div className={`mini-planet ${className}`} aria-hidden>
      <svg viewBox="0 0 60 60" width="52" height="52">
        <circle cx="30" cy="30" r="22" fill="#edd9c4" stroke="#1f1916" strokeWidth="1.1" />
        <ellipse cx="24" cy="24" rx="6" ry="4" fill="#f5e6d3" opacity="0.5" />
        <circle cx="38" cy="34" r="3.5" fill="#dcc4aa" opacity="0.4" />
        <ellipse cx="30" cy="48" rx="28" ry="5" fill="none" stroke="#c4956a" strokeWidth="1.2" opacity="0.35" />
      </svg>
    </div>
  );
}
