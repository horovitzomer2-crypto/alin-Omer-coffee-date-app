import { useId } from "react";
import { motion } from "framer-motion";
import { OmerCharacter } from "../characters/OmerCharacter";
import { AlinCharacter } from "../characters/AlinCharacter";
import { FloatingHearts } from "../decor/FloatingDecor";
import { AnimatedSunset } from "../decor/CoffeeSteam";
import { HandDrawnStar, SparkleStar, FloatingMusicNotes } from "../illustrations/HandDrawnElements";
import { CafeTableIllustration } from "../illustrations/IllustrationAssets";

function TelAvivSkyline() {
  return (
    <svg viewBox="0 0 360 260" preserveAspectRatio="xMidYMax slice" className="skyline">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#faf3e8" />
          <stop offset="28%" stopColor="#f5d4b0" />
          <stop offset="62%" stopColor="#e8a882" />
          <stop offset="100%" stopColor="#d4845f" stopOpacity="0.45" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="78%" cy="20%">
          <stop offset="0%" stopColor="#f5e0a8" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#f0c878" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#f5e0a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="360" height="260" fill="url(#skyGrad)" />
      <circle cx="278" cy="48" r="36" fill="#f5d4a0" opacity="0.4" />
      <ellipse cx="278" cy="48" rx="72" ry="72" fill="url(#sunGlow)" />

      <g opacity="0.42">
        <rect x="18" y="128" width="5" height="60" fill="#2a2520" rx="1" />
        <path d="M20 128 Q-2 106 -6 86 Q14 96 20 108 Q28 96 46 86 Q40 106 20 128" fill="#4a6830" />
        <rect x="322" y="122" width="5" height="66" fill="#2a2520" rx="1" />
        <path d="M324 122 Q302 100 298 80 Q316 90 324 102 Q332 90 350 80 Q344 100 324 122" fill="#4a6830" />
      </g>

      <path d="M88 168 L98 118 L108 168 Z" fill="#2a2520" opacity="0.1" />
      <path d="M118 168 L128 108 L138 168 Z" fill="#2a2520" opacity="0.12" />
      <path d="M148 168 L158 128 L168 168 Z" fill="#2a2520" opacity="0.09" />
      {[12, 35, 55, 178, 198, 218, 238, 258, 278, 298, 318, 338].map((x, i) => (
        <rect
          key={x}
          x={x}
          y={136 - (i % 4) * 16}
          width={14 + (i % 3) * 7}
          height={56 + (i % 4) * 18}
          fill="#2a2520"
          opacity="0.1"
          rx="1"
        />
      ))}

      <rect x="0" y="186" width="360" height="74" fill="#f0e0ce" opacity="0.58" />
      {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((x) => (
        <rect key={x} x={x} y="186" width="2.5" height="34" fill="#1f1916" opacity="0.1" />
      ))}
      <rect x="0" y="186" width="360" height="4" fill="#1f1916" opacity="0.08" rx="1" />

      <path d="M10 176 Q180 160 350 176" fill="none" stroke="#1f1916" strokeWidth="0.7" opacity="0.12" />
      {[25, 65, 105, 145, 185, 225, 265, 305, 340].map((x, i) => (
        <circle key={x} cx={x} cy={184 + (i % 2) * 4} r="3.5" fill="#f5d878" opacity="0.65" />
      ))}

      <path d="M0 216 Q90 208 180 212 T360 216 L360 260 L0 260 Z" fill="#8ab4c8" opacity="0.22" />
    </svg>
  );
}

export function CoffeeTableScene({ expanded = false }) {
  const uid = useId().replace(/:/g, "");
  const starPositions = [
    { left: "5%", top: "10%", size: 13 },
    { left: "90%", top: "15%", size: 11 },
    { left: "80%", top: "6%", size: 15 },
    { left: "12%", top: "20%", size: 12 },
    { left: "50%", top: "8%", size: 10 },
  ];

  return (
    <div className={`coffee-table-scene ${expanded ? "expanded" : ""}`}>
      {expanded && (
        <div className="sunset-backdrop" aria-hidden>
          <AnimatedSunset>
            <TelAvivSkyline />
          </AnimatedSunset>
        </div>
      )}

      <FloatingMusicNotes count={2} />

      <div className="scene-stars hand-stars" aria-hidden>
        {starPositions.map((s, i) => (
          <motion.div
            key={i}
            style={{ left: s.left, top: s.top, position: "absolute" }}
            animate={{ y: [0, -8, 0], opacity: [0.3, 0.65, 0.3], rotate: [0, 15, 0] }}
            transition={{ duration: 4.5 + i * 0.4, repeat: Infinity, delay: i * 0.35, ease: "easeInOut" }}
          >
            {i % 2 === 0 ? <HandDrawnStar size={s.size} /> : <SparkleStar size={s.size} />}
          </motion.div>
        ))}
      </div>

      <FloatingHearts count={6} />

      <motion.div
        className="table-setup"
        initial={{ opacity: 0, y: 28, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="seated omer-seat">
          <OmerCharacter pose="sitting" size={82} look="right" />
        </div>

        <div className="coffee-table">
          <CafeTableIllustration width={136} showSteam uid={uid} />
        </div>

        <div className="seated alin-seat">
          <AlinCharacter pose="sitting" size={82} look="left" />
        </div>
      </motion.div>
    </div>
  );
}
