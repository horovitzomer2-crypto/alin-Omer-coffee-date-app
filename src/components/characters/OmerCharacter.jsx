import { useId } from "react";
import { motion } from "framer-motion";

const ink = "#1f1916";
const skin = "#c8956a";
const skinLight = "#d4a574";
const shirt = "#a8bdd4";
const stripe = "#6a8aaa";
const pants = "#222018";
const shoe = "#f5f0ea";
const silver = "#b8b8bc";

function OmerHead({ uid, look, sitting }) {
  const turn = sitting && look === "right" ? 4 : sitting && look === "left" ? -4 : 0;
  return (
    <g transform={`rotate(${turn} 52 36)`}>
      {/* short curly hair */}
      <path
        d="M34 24 Q28 10 52 7 Q76 10 70 24 Q74 16 62 12 Q52 4 42 12 Q30 16 34 24"
        fill="#1a1210"
        stroke={ink}
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path d="M36 14 Q40 10 44 14 M46 12 Q50 8 54 12 M56 14 Q60 10 64 14" fill="none" stroke="#1a1210" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M38 20 Q42 17 46 20 M48 18 Q52 15 56 18" fill="none" stroke="#1a1210" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />

      <ellipse cx="52" cy="36" rx="16" ry="18" fill={`url(#${uid}-omerSkin)`} stroke={ink} strokeWidth="1.4" />

      {/* sunglasses */}
      <rect x="34" y="31" width="17" height="10" rx="2.5" fill="#111" stroke={ink} strokeWidth="0.9" />
      <rect x="53" y="31" width="17" height="10" rx="2.5" fill="#111" stroke={ink} strokeWidth="0.9" />
      <line x1="51" y1="36" x2="53" y2="36" stroke={ink} strokeWidth="0.8" />
      <line x1="33" y1="35" x2="34" y2="35" stroke={ink} strokeWidth="0.7" />
      <line x1="70" y1="35" x2="71" y2="35" stroke={ink} strokeWidth="0.7" />

      {/* mustache & goatee */}
      <path d="M44 46 Q52 49 60 46" fill="none" stroke="#1a1210" strokeWidth="1.1" strokeLinecap="round" opacity="0.85" />
      <path d="M48 48 Q52 54 56 48 Q54 52 52 53 Q50 52 48 48" fill="#1a1210" opacity="0.7" stroke={ink} strokeWidth="0.5" />
    </g>
  );
}

function OmerBodyStanding({ uid, walking }) {
  return (
    <>
      <rect x="48" y="52" width="8" height="8" fill={`url(#${uid}-omerSkin)`} stroke={ink} strokeWidth="0.7" />
      {/* white tee */}
      <path d="M40 58 Q52 54 64 58 L62 68 L42 68 Z" fill="#faf7f2" stroke={ink} strokeWidth="0.9" />
      {/* open striped shirt */}
      <path d="M30 66 Q52 58 74 66 L72 118 Q52 126 32 118 Z" fill={`url(#${uid}-omerShirt)`} stroke={ink} strokeWidth="1.4" />
      <path d="M30 66 L32 118" fill="none" stroke={ink} strokeWidth="1.1" />
      <path d="M74 66 L72 118" fill="none" stroke={ink} strokeWidth="1.1" />
      {[70, 78, 86, 94, 102, 110].map((y) => (
        <line key={y} x1="34" y1={y} x2="70" y2={y} stroke={stripe} strokeWidth="2" opacity="0.5" strokeLinecap="round" />
      ))}
      {/* arms */}
      <path
        d={walking ? "M32 74 Q18 90 24 106" : "M32 74 Q22 92 28 112"}
        fill="none"
        stroke={ink}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d={walking ? "M72 74 Q86 90 80 106" : "M72 74 Q82 92 76 112"}
        fill="none"
        stroke={ink}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* baggy pants + chain */}
      <path d="M36 118 L34 158 Q46 164 52 158" fill={pants} stroke={ink} strokeWidth="1.4" />
      <path d="M68 118 L70 158 Q58 164 52 158" fill={pants} stroke={ink} strokeWidth="1.4" />
      <path d="M62 120 Q66 132 62 144" fill="none" stroke={silver} strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="62" cy="146" r="2" fill={silver} stroke={ink} strokeWidth="0.4" />
      {/* sneakers */}
      <ellipse cx="42" cy="162" rx="13" ry="6" fill={shoe} stroke={ink} strokeWidth="1.2" />
      <ellipse cx="62" cy="162" rx="13" ry="6" fill={shoe} stroke={ink} strokeWidth="1.2" />
      <path d="M34 161 Q42 159 50 161" fill="none" stroke={ink} strokeWidth="0.5" opacity="0.35" />
    </>
  );
}

function OmerBodySitting({ uid, look }) {
  const mugSide = look === "right" ? 1 : -1;
  return (
    <>
      <rect x="48" y="52" width="8" height="8" fill={`url(#${uid}-omerSkin)`} stroke={ink} strokeWidth="0.7" />
      <path d="M40 58 Q52 54 64 58 L62 66 L42 66 Z" fill="#faf7f2" stroke={ink} strokeWidth="0.9" />
      <path d="M32 66 Q52 60 72 66 L70 106 Q52 112 34 106 Z" fill={`url(#${uid}-omerShirt)`} stroke={ink} strokeWidth="1.4" />
      {[72, 80, 88, 96].map((y) => (
        <line key={y} x1="36" y1={y} x2="68" y2={y} stroke={stripe} strokeWidth="1.8" opacity="0.45" strokeLinecap="round" />
      ))}
      <path d="M32 74 Q24 82 20 90" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M72 74 Q80 82 84 90" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
      {mugSide > 0 && (
        <g transform="translate(78, 82)">
          <rect width="10" height="11" rx="2" fill="#faf7f2" stroke={ink} strokeWidth="0.8" />
          <ellipse cx="5" cy="3" rx="4" ry="1.6" fill="#5c3d28" opacity="0.55" />
        </g>
      )}
      <path d="M36 106 L34 136 Q52 142 70 136 L68 106 Z" fill={pants} stroke={ink} strokeWidth="1.3" />
      <path d="M34 136 L32 148 Q42 153 47 148" fill={pants} stroke={ink} strokeWidth="1" />
      <path d="M70 136 L72 148 Q62 153 57 148" fill={pants} stroke={ink} strokeWidth="1" />
    </>
  );
}

function OmerBack() {
  return (
    <>
      <path d="M34 20 Q52 8 70 20 Q72 14 62 10 Q52 5 42 10 Q32 14 34 20" fill="#1a1210" stroke={ink} strokeWidth="0.8" />
      <path d="M36 66 Q52 58 68 66 L66 114 Q52 120 38 114 Z" fill={shirt} stroke={ink} strokeWidth="1.3" />
      {[72, 82, 92, 102].map((y) => (
        <line key={y} x1="40" y1={y} x2="64" y2={y} stroke={stripe} strokeWidth="1.8" opacity="0.55" />
      ))}
      <path d="M38 114 L36 154 Q46 158 52 154" fill={pants} stroke={ink} strokeWidth="1.2" />
      <path d="M66 114 L68 154 Q58 158 52 154" fill={pants} stroke={ink} strokeWidth="1.2" />
      <ellipse cx="44" cy="158" rx="11" ry="5" fill={shoe} stroke={ink} strokeWidth="1" />
      <ellipse cx="60" cy="158" rx="11" ry="5" fill={shoe} stroke={ink} strokeWidth="1" />
    </>
  );
}

export function OmerCharacter({ pose = "standing", size = 120, className = "", look = "center" }) {
  const uid = useId().replace(/:/g, "");
  const walking = pose === "walking";
  const sitting = pose === "sitting";
  const back = pose === "back";
  const Wrapper = walking ? motion.g : "g";
  const walkProps = walking
    ? { animate: { y: [0, -3, 0] }, transition: { duration: 0.55, repeat: Infinity, ease: "easeInOut" } }
    : {};

  return (
    <svg
      viewBox="0 0 104 172"
      width={size}
      height={size * 1.65}
      className={`omer-char sketch-char ${className}`}
      aria-hidden
    >
      <defs>
        <radialGradient id={`${uid}-omerSkin`} cx="38%" cy="30%">
          <stop offset="0%" stopColor={skinLight} />
          <stop offset="100%" stopColor={skin} />
        </radialGradient>
        <radialGradient id={`${uid}-omerShirt`} cx="50%" cy="25%">
          <stop offset="0%" stopColor="#c4d4e4" />
          <stop offset="100%" stopColor={shirt} />
        </radialGradient>
      </defs>
      <Wrapper {...walkProps}>
        {back ? (
          <OmerBack />
        ) : (
          <>
            <OmerHead uid={uid} look={look} sitting={sitting} />
            {sitting ? <OmerBodySitting uid={uid} look={look} /> : <OmerBodyStanding uid={uid} walking={walking} />}
          </>
        )}
      </Wrapper>
    </svg>
  );
}
