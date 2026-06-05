import { useId } from "react";
import { motion } from "framer-motion";

const ink = "#1f1916";
const skin = "#b8895a";
const skinLight = "#c8956a";
const tee = "#e8b84a";
const teeLight = "#f0cc60";
const jeans = "#a8c4d8";
const jeansLight = "#c4dce8";
const shoe = "#f5f0ea";

function AlinHair() {
  return (
    <>
      <ellipse cx="52" cy="34" rx="38" ry="32" fill="#1a1210" stroke={ink} strokeWidth="1" />
      <path
        d="M16 38 Q12 58 18 78 Q26 68 22 48 Q20 62 28 82 Q36 72 32 52 Q34 66 42 86 Q50 76 46 56 Q48 70 56 90 Q64 80 60 60 Q62 74 70 94 Q78 84 74 64 Q76 78 82 98 Q88 88 84 68"
        fill="#1a1210"
        stroke={ink}
        strokeWidth="0.5"
        opacity="0.85"
      />
      <path d="M22 42 Q18 52 24 62 M76 40 Q80 52 74 62 M30 24 Q38 18 46 24 M58 22 Q66 16 74 22" fill="none" stroke="#1a1210" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <circle cx="20" cy="44" r="9" fill="#1a1210" opacity="0.9" />
      <circle cx="84" cy="44" r="9" fill="#1a1210" opacity="0.9" />
      <circle cx="32" cy="18" r="8" fill="#1a1210" opacity="0.85" />
      <circle cx="72" cy="18" r="8" fill="#1a1210" opacity="0.85" />
      <circle cx="52" cy="10" r="7" fill="#1a1210" opacity="0.8" />
    </>
  );
}

function AlinFace({ uid, look, sitting }) {
  const turn = sitting && look === "left" ? -5 : sitting && look === "right" ? 5 : 0;
  return (
    <g transform={`rotate(${turn} 52 44)`}>
      <ellipse cx="52" cy="44" rx="14" ry="16" fill={`url(#${uid}-alinSkin)`} stroke={ink} strokeWidth="1.3" />
      {/* round glasses */}
      <circle cx="44" cy="43" r="7" fill="none" stroke={ink} strokeWidth="1.1" />
      <circle cx="60" cy="43" r="7" fill="none" stroke={ink} strokeWidth="1.1" />
      <line x1="51" y1="43" x2="53" y2="43" stroke={ink} strokeWidth="0.8" />
      <line x1="37" y1="42" x2="34" y2="41" stroke={ink} strokeWidth="0.7" />
      <line x1="67" y1="42" x2="70" y2="41" stroke={ink} strokeWidth="0.7" />
      <circle cx="44" cy="43" r="2.5" fill={ink} opacity="0.15" />
      <circle cx="60" cy="43" r="2.5" fill={ink} opacity="0.15" />
      <path d="M46 50 Q52 54 58 50" fill="none" stroke={ink} strokeWidth="1" strokeLinecap="round" />
    </g>
  );
}

function AlinBodySitting({ uid, look }) {
  const mugSide = look === "left" ? 1 : -1;
  return (
    <>
      <rect x="48" y="58" width="8" height="7" fill={`url(#${uid}-alinSkin)`} stroke={ink} strokeWidth="0.6" />
      <path d="M32 66 Q52 58 72 66 L70 102 Q52 108 34 102 Z" fill={`url(#${uid}-alinTee)`} stroke={ink} strokeWidth="1.3" />
      <path d="M32 74 Q24 82 20 88" fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
      <path d="M72 74 Q80 82 84 88" fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
      {mugSide > 0 && (
        <g transform="translate(14, 80)">
          <rect width="10" height="11" rx="2" fill="#faf7f2" stroke={ink} strokeWidth="0.8" />
          <ellipse cx="5" cy="3" rx="4" ry="1.6" fill="#5c3d28" opacity="0.55" />
        </g>
      )}
      <path d="M36 102 L34 132 Q52 138 70 132 L68 102 Z" fill={`url(#${uid}-alinJeans)`} stroke={ink} strokeWidth="1.3" />
      <path d="M34 132 L32 144 Q42 149 47 144" fill={`url(#${uid}-alinJeans)`} stroke={ink} strokeWidth="1" />
      <path d="M70 132 L72 144 Q62 149 57 144" fill={`url(#${uid}-alinJeans)`} stroke={ink} strokeWidth="1" />
    </>
  );
}

function AlinBack() {
  return (
    <>
      <ellipse cx="52" cy="32" rx="36" ry="30" fill="#1a1210" stroke={ink} strokeWidth="0.8" />
      <path d="M34 66 Q52 58 70 66 L68 112 Q52 118 38 112 Z" fill={tee} stroke={ink} strokeWidth="1.2" />
      <path d="M38 112 L36 152 Q46 156 52 152" fill={jeans} stroke={ink} strokeWidth="1.1" />
      <path d="M66 112 L68 152 Q58 156 52 152" fill={jeans} stroke={ink} strokeWidth="1.1" />
      <ellipse cx="44" cy="156" rx="11" ry="5" fill={shoe} stroke={ink} strokeWidth="1" />
      <ellipse cx="60" cy="156" rx="11" ry="5" fill={shoe} stroke={ink} strokeWidth="1" />
    </>
  );
}

export function AlinCharacter({ pose = "standing", size = 120, className = "", flip = false, look = "center" }) {
  const uid = useId().replace(/:/g, "");
  const walking = pose === "walking";
  const sitting = pose === "sitting";
  const back = pose === "back";
  const Wrapper = walking ? motion.g : "g";
  const walkProps = walking
    ? { animate: { y: [0, -3, 0] }, transition: { duration: 0.55, repeat: Infinity, ease: "easeInOut", delay: 0.1 } }
    : {};

  const BodyStanding = () => (
    <>
      <rect x="48" y="58" width="8" height="7" fill={`url(#${uid}-alinSkin)`} stroke={ink} strokeWidth="0.6" />
      <path d="M30 66 Q52 56 74 66 L72 118 Q52 128 32 118 Z" fill={`url(#${uid}-alinTee)`} stroke={ink} strokeWidth="1.4" />
      <ellipse cx="52" cy="82" rx="10" ry="8" fill="none" stroke={ink} strokeWidth="0.7" opacity="0.18" />
      <path
        d={walking ? "M32 76 Q20 92 26 108" : "M32 76 Q22 94 28 112"}
        fill="none"
        stroke={ink}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d={walking ? "M72 76 Q84 92 78 108" : "M72 76 Q82 94 76 112"}
        fill="none"
        stroke={ink}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M34 118 L32 158 Q44 164 52 158" fill={`url(#${uid}-alinJeans)`} stroke={ink} strokeWidth="1.4" />
      <path d="M70 118 L72 158 Q60 164 52 158" fill={`url(#${uid}-alinJeans)`} stroke={ink} strokeWidth="1.4" />
      <ellipse cx="42" cy="162" rx="13" ry="6" fill={shoe} stroke={ink} strokeWidth="1.2" />
      <ellipse cx="62" cy="162" rx="13" ry="6" fill={shoe} stroke={ink} strokeWidth="1.2" />
    </>
  );

  return (
    <svg
      viewBox="0 0 104 172"
      width={size}
      height={size * 1.65}
      className={`alin-char sketch-char ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden
    >
      <defs>
        <radialGradient id={`${uid}-alinSkin`} cx="38%" cy="30%">
          <stop offset="0%" stopColor={skinLight} />
          <stop offset="100%" stopColor={skin} />
        </radialGradient>
        <radialGradient id={`${uid}-alinTee`} cx="50%" cy="25%">
          <stop offset="0%" stopColor={teeLight} />
          <stop offset="100%" stopColor={tee} />
        </radialGradient>
        <linearGradient id={`${uid}-alinJeans`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={jeansLight} />
          <stop offset="100%" stopColor={jeans} />
        </linearGradient>
      </defs>
      <Wrapper {...walkProps}>
        {back ? (
          <AlinBack />
        ) : (
          <>
            <AlinHair />
            <AlinFace uid={uid} look={look} sitting={sitting} />
            {sitting ? <AlinBodySitting uid={uid} look={look} /> : <BodyStanding />}
          </>
        )}
      </Wrapper>
    </svg>
  );
}
