import { motion } from "framer-motion";

const ink = "#1a1512";
const peach = "#d4845f";

export function HandDrawnStar({ size = 16, style = {}, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={style}
      className={className}
      aria-hidden
    >
      <path
        d="M12 2 L13.5 9 L21 10 L14.5 14.5 L16.5 22 L12 17.5 L7.5 22 L9.5 14.5 L3 10 L10.5 9 Z"
        fill="none"
        stroke={peach}
        strokeWidth="1.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M12 5 L12.8 9.5 L17 10.2 L13.5 13 L14.2 17.5 L12 15 L9.8 17.5 L10.5 13 L7 10.2 L11.2 9.5 Z"
        fill={peach}
        opacity="0.25"
      />
    </svg>
  );
}

export function SparkleStar({ size = 12, style = {}, className = "" }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} style={style} className={className} aria-hidden>
      <path d="M10 1 L10.5 8 L18 9 L11 12 L12 19 L10 15 L8 19 L9 12 L2 9 L9.5 8 Z" fill="none" stroke={peach} strokeWidth="1" strokeLinejoin="round" />
      <circle cx="10" cy="10" r="1.5" fill={peach} opacity="0.5" />
    </svg>
  );
}

export function DoodleHeart({ size = 14, style = {} }) {
  return (
    <svg viewBox="0 0 20 18" width={size} height={size * 0.9} style={style} aria-hidden>
      <path
        d="M10 16 C10 16 2 10 2 6 C2 3.5 4 2 6 2 C7.5 2 9 3 10 4.5 C11 3 12.5 2 14 2 C16 2 18 3.5 18 6 C18 10 10 16 10 16 Z"
        fill="none"
        stroke={peach}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandDrawnCalendar({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke={peach} strokeWidth="1.3" />
      <line x1="3" y1="10" x2="21" y2="10" stroke={peach} strokeWidth="1.2" />
      <line x1="8" y1="3" x2="8" y2="7" stroke={peach} strokeWidth="1.3" strokeLinecap="round" />
      <line x1="16" y1="3" x2="16" y2="7" stroke={peach} strokeWidth="1.3" strokeLinecap="round" />
      <rect x="7" y="13" width="3" height="3" rx="0.5" fill={peach} opacity="0.45" />
      <rect x="14" y="13" width="3" height="3" rx="0.5" fill={peach} opacity="0.35" />
    </svg>
  );
}

export function HandDrawnClock({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <circle cx="12" cy="12" r="9" fill="none" stroke={peach} strokeWidth="1.3" />
      <line x1="12" y1="12" x2="12" y2="7" stroke={peach} strokeWidth="1.3" strokeLinecap="round" />
      <line x1="12" y1="12" x2="16" y2="14" stroke={peach} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="1.2" fill={peach} />
    </svg>
  );
}

export function HandDrawnSparkles({ size = 16 }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden>
      <path d="M10 2 L10.8 7 L16 8 L11 11 L12 16 L10 13 L8 16 L9 11 L4 8 L9.2 7 Z" fill="none" stroke={peach} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M16 3 L16.5 5 L18.5 5.5 L16.5 6 L16 8 L15.5 6 L13.5 5.5 L15.5 5 Z" fill={peach} opacity="0.4" />
      <path d="M4 14 L4.4 15.5 L6 16 L4.4 16.5 L4 18 L3.6 16.5 L2 16 L3.6 15.5 Z" fill={peach} opacity="0.35" />
    </svg>
  );
}

export function HandDrawnCoffee({ size = 18 }) {
  return (
    <svg viewBox="0 0 20 22" width={size} height={size * 1.1} aria-hidden>
      <rect x="3" y="8" width="12" height="10" rx="3" fill="none" stroke={peach} strokeWidth="1.2" />
      <path d="M15 10 Q18 10 18 13 Q18 16 15 16" fill="none" stroke={peach} strokeWidth="1.1" />
      <path d="M5 5 Q10 3 15 5" fill="none" stroke={peach} strokeWidth="1" opacity="0.5" strokeLinecap="round" />
      <ellipse cx="9" cy="10" rx="4" ry="1.5" fill={peach} opacity="0.3" />
    </svg>
  );
}

export function HandDrawnPlanet({ size = 72, variant = "small", className = "" }) {
  return (
    <motion.div
      className={`hand-planet ${className}`}
      animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden
    >
      <svg viewBox="0 0 80 80" width={size} height={size}>
        {variant === "saturn" ? (
          <>
            <ellipse cx="40" cy="54" rx="36" ry="9" fill="none" stroke="#c4956a" strokeWidth="1.8" opacity="0.45" />
            <ellipse cx="40" cy="54" rx="30" ry="7" fill="none" stroke="#d4a574" strokeWidth="1.2" opacity="0.3" />
            <circle cx="40" cy="36" r="20" fill="#e8c9a8" stroke={ink} strokeWidth="1.3" />
            <ellipse cx="34" cy="30" rx="6" ry="4" fill="#f5e0c8" opacity="0.55" />
            <circle cx="48" cy="40" r="3" fill="#dcc4aa" opacity="0.4" />
          </>
        ) : (
          <>
            <circle cx="40" cy="40" r="24" fill="#edd9c4" stroke={ink} strokeWidth="1.3" />
            <ellipse cx="32" cy="32" rx="7" ry="5" fill="#f5e6d3" opacity="0.5" />
            <circle cx="50" cy="46" r="4" fill="#dcc4aa" opacity="0.45" />
            <circle cx="36" cy="48" r="3" fill="#dcc4aa" opacity="0.35" />
            <circle cx="46" cy="34" r="2.5" fill="#dcc4aa" opacity="0.3" />
          </>
        )}
      </svg>
    </motion.div>
  );
}

export function MusicNote({ size = 14, style = {} }) {
  return (
    <svg viewBox="0 0 16 20" width={size} height={size * 1.25} style={style} aria-hidden>
      <ellipse cx="5" cy="16" rx="4" ry="3" fill="none" stroke={peach} strokeWidth="1.1" />
      <line x1="9" y1="16" x2="9" y2="3" stroke={peach} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M9 3 Q14 2 14 6 Q14 9 9 8" fill="none" stroke={peach} strokeWidth="1.1" />
    </svg>
  );
}

export function FloatingMusicNotes({ count = 3 }) {
  const notes = [
    { left: "78%", top: "14%", delay: 0, size: 13 },
    { left: "12%", top: "72%", delay: 1.2, size: 11 },
    { left: "88%", top: "68%", delay: 0.6, size: 12 },
  ].slice(0, count);

  return (
    <div className="floating-music" aria-hidden>
      {notes.map((n, i) => (
        <motion.div
          key={i}
          style={{ left: n.left, top: n.top, position: "absolute" }}
          animate={{ y: [0, -10, 0], opacity: [0.3, 0.65, 0.3], rotate: [0, 8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: n.delay, ease: "easeInOut" }}
        >
          <MusicNote size={n.size} />
        </motion.div>
      ))}
    </div>
  );
}

export function FugaziThumb() {
  return (
    <svg viewBox="0 0 80 64" width="100%" height="100%" aria-hidden>
      <defs>
        <linearGradient id="fugaziWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d2a1e" />
          <stop offset="100%" stopColor="#1e1612" />
        </linearGradient>
        <radialGradient id="fugaziLamp" cx="50%" cy="30%">
          <stop offset="0%" stopColor="#f5d878" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#d4845f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="80" height="64" rx="10" fill="url(#fugaziWall)" />
      <rect width="80" height="64" rx="10" fill="url(#fugaziLamp)" />
      <rect x="8" y="8" width="28" height="36" fill="#2a1f18" stroke="#1a1512" strokeWidth="0.5" rx="1" />
      <rect x="44" y="12" width="22" height="32" fill="#352820" stroke="#1a1512" strokeWidth="0.5" rx="1" />
      <rect x="12" y="14" width="8" height="10" fill="#f5d878" opacity="0.35" />
      <rect x="48" y="18" width="8" height="10" fill="#f5d878" opacity="0.28" />
      <ellipse cx="40" cy="52" rx="22" ry="5" fill="#141010" opacity="0.6" />
      <circle cx="22" cy="50" r="6" fill="#5c3d28" opacity="0.5" />
      <circle cx="52" cy="51" r="5" fill="#5c3d28" opacity="0.4" />
      <rect x="30" y="44" width="20" height="8" fill="#4a3528" rx="1" opacity="0.7" />
      <circle cx="40" cy="18" r="4" fill="#f5d878" opacity="0.55" />
      <path d="M36 18 Q40 14 44 18" fill="none" stroke="#f5d878" strokeWidth="0.8" opacity="0.4" />
    </svg>
  );
}

export function AdaLewinskyThumb() {
  return (
    <svg viewBox="0 0 80 64" width="100%" height="100%" aria-hidden>
      <defs>
        <linearGradient id="adaSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#faf3e8" />
          <stop offset="55%" stopColor="#d4e4d0" />
          <stop offset="100%" stopColor="#a8c4a0" />
        </linearGradient>
      </defs>
      <rect width="80" height="64" rx="10" fill="url(#adaSky)" />
      <circle cx="64" cy="12" r="9" fill="#f0c878" opacity="0.6" />
      <rect x="4" y="16" width="34" height="42" fill="#fff9f2" stroke="#1a1512" strokeWidth="0.8" rx="2" />
      <rect x="42" y="20" width="30" height="38" fill="#fff9f2" stroke="#1a1512" strokeWidth="0.8" rx="2" />
      <rect x="10" y="22" width="10" height="12" fill="#f5d4a8" opacity="0.45" />
      <rect x="24" y="22" width="8" height="12" fill="#f5d4a8" opacity="0.35" />
      <rect x="48" y="26" width="10" height="12" fill="#f5d4a8" opacity="0.4" />
      <rect x="62" y="26" width="6" height="12" fill="#f5d4a8" opacity="0.3" />
      <rect x="18" y="38" width="14" height="18" fill="#e8d4c0" stroke="#1a1512" strokeWidth="0.5" rx="1" />
      <rect x="50" y="42" width="14" height="14" fill="#e8d4c0" stroke="#1a1512" strokeWidth="0.5" rx="1" />
      <path d="M0 36 Q20 32 40 34 T80 36" fill="none" stroke="#8ab4a0" strokeWidth="2" opacity="0.5" />
      <ellipse cx="40" cy="54" rx="28" ry="5" fill="#8ab4a0" opacity="0.2" />
      <rect x="6" y="56" width="68" height="8" fill="#8ab4a0" opacity="0.15" rx="1" />
    </svg>
  );
}

export function SurpriseThumb() {
  return (
    <svg viewBox="0 0 80 64" width="100%" height="100%" aria-hidden>
      <defs>
        <linearGradient id="surpriseGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eec4ad" />
          <stop offset="100%" stopColor="#f5ddd0" />
        </linearGradient>
      </defs>
      <rect width="80" height="64" rx="10" fill="url(#surpriseGrad)" />
      <text x="40" y="42" textAnchor="middle" fill="#d4845f" fontSize="32" fontWeight="700" fontFamily="serif">
        ?
      </text>
    </svg>
  );
}

export function HandDrawnShootingStar({ className = "" }) {
  return (
    <motion.div
      className={`shooting-star ${className}`}
      initial={{ opacity: 0, x: 30, y: -10 }}
      animate={{ opacity: [0, 0.9, 0], x: [-10, -70], y: [0, 35] }}
      transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 5, ease: "easeOut" }}
      aria-hidden
    >
      <svg viewBox="0 0 70 24" width="56" height="20">
        <path d="M62 12 Q35 12 8 12" fill="none" stroke={peach} strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" />
        <path d="M8 12 L14 8 L14 16 Z" fill={peach} />
        <path
          d="M6 12 L7.5 9 L9 12 L7.5 15 Z"
          fill="none"
          stroke={peach}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}
