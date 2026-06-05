import { motion } from "framer-motion";
import { HandDrawnStar, SparkleStar, DoodleHeart } from "../illustrations/HandDrawnElements";

const starPositions = [
  { left: "6%", top: "14%", size: 14, type: "drawn" },
  { left: "84%", top: "20%", size: 11, type: "sparkle" },
  { left: "12%", top: "58%", size: 12, type: "sparkle" },
  { left: "90%", top: "52%", size: 15, type: "drawn" },
  { left: "70%", top: "76%", size: 10, type: "sparkle" },
  { left: "20%", top: "80%", size: 13, type: "drawn" },
  { left: "50%", top: "10%", size: 11, type: "sparkle" },
  { left: "92%", top: "78%", size: 12, type: "drawn" },
];

const starVariants = {
  float: (i) => ({
    y: [0, -10 - i * 1.5, 0],
    opacity: [0.35, 0.75, 0.35],
    rotate: [0, 18, 0],
    transition: {
      duration: 5 + i * 0.5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: i * 0.35,
    },
  }),
};

export function FloatingStars({ count = 5, className = "" }) {
  const positions = starPositions.slice(0, count);

  return (
    <div className={`floating-stars ${className}`} aria-hidden>
      {positions.map((p, i) => (
        <motion.div
          key={i}
          className="star-item"
          style={{ left: p.left, top: p.top, position: "absolute" }}
          custom={i}
          animate="float"
          variants={starVariants}
        >
          {p.type === "drawn" ? (
            <HandDrawnStar size={p.size} />
          ) : (
            <SparkleStar size={p.size} />
          )}
        </motion.div>
      ))}
    </div>
  );
}

export function FloatingPlanet({ variant = "saturn", className = "", style = {} }) {
  return (
    <motion.div
      className={`floating-planet ${variant} ${className}`}
      style={style}
      animate={{ y: [0, -12, 0], rotate: [0, 4, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden
    >
      <svg viewBox="0 0 80 80" width="72" height="72">
        {variant === "saturn" ? (
          <>
            <ellipse cx="40" cy="52" rx="34" ry="8" fill="none" stroke="#c4956a" strokeWidth="1.8" opacity="0.45" />
            <ellipse cx="40" cy="52" rx="28" ry="6" fill="none" stroke="#d4a574" strokeWidth="1.2" opacity="0.3" />
            <circle cx="40" cy="38" r="18" fill="#e8c9a8" stroke="#1a1512" strokeWidth="1.2" />
            <ellipse cx="34" cy="32" rx="5" ry="3.5" fill="#f0dcc4" opacity="0.55" />
          </>
        ) : (
          <>
            <circle cx="40" cy="40" r="22" fill="#edd9c4" stroke="#1a1512" strokeWidth="1.2" />
            <ellipse cx="32" cy="34" rx="6" ry="4" fill="#f5e6d3" opacity="0.5" />
            <circle cx="48" cy="44" r="3.5" fill="#dcc4aa" opacity="0.4" />
            <circle cx="38" cy="48" r="3" fill="#dcc4aa" opacity="0.35" />
          </>
        )}
      </svg>
    </motion.div>
  );
}

export function ShootingStar({ className = "" }) {
  return (
    <motion.div
      className={`shooting-star ${className}`}
      initial={{ opacity: 0, x: 40, y: -20 }}
      animate={{ opacity: [0, 1, 0], x: [-20, -80], y: [0, 40] }}
      transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 4, ease: "easeOut" }}
      aria-hidden
    >
      <svg viewBox="0 0 60 20" width="48" height="16">
        <line x1="55" y1="10" x2="8" y2="10" stroke="#d4845f" strokeWidth="1.5" strokeLinecap="round" />
        <polygon points="8,10 14,7 14,13" fill="#d4845f" />
      </svg>
    </motion.div>
  );
}

export function FloatingHearts({ count = 4 }) {
  const items = [
    { left: "10%", top: "28%", delay: 0 },
    { left: "82%", top: "24%", delay: 0.8 },
    { left: "88%", top: "62%", delay: 1.2 },
    { left: "14%", top: "68%", delay: 0.5 },
    { left: "50%", top: "18%", delay: 1.5 },
  ].slice(0, count);

  return (
    <div className="floating-hearts" aria-hidden>
      {items.map((h, i) => (
        <motion.div
          key={i}
          className="float-heart"
          style={{ left: h.left, top: h.top, position: "absolute" }}
          animate={{ y: [0, -14, 0], opacity: [0.3, 0.65, 0.3], scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, delay: h.delay, ease: "easeInOut" }}
        >
          <DoodleHeart size={i % 2 === 0 ? 14 : 12} />
        </motion.div>
      ))}
    </div>
  );
}

export function ConfettiPieces({ active }) {
  if (!active) return null;

  const shapes = ["rect", "circle", "heart", "star"];
  const pieces = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    left: `${5 + (i * 4.1) % 90}%`,
    top: `${4 + (i * 6.7) % 35}%`,
    color: ["#d4845f", "#e8b84a", "#c4956a", "#1a1512", "#edd9c4", "#eec4ad"][i % 6],
    delay: i * 0.06,
    size: 5 + (i % 5) * 2,
    rotate: (i * 37) % 360,
    shape: shapes[i % shapes.length],
  }));

  return (
    <div className="confetti-pieces" aria-hidden>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className={`confetti-piece confetti-${p.shape}`}
          style={{
            left: p.left,
            top: p.top,
            background: p.shape === "heart" || p.shape === "star" ? "transparent" : p.color,
            width: p.size,
            height: p.shape === "rect" ? p.size * 0.55 : p.size,
            rotate: `${p.rotate}deg`,
            color: p.color,
          }}
          initial={{ opacity: 0, y: -24, scale: 0 }}
          animate={{
            opacity: [0, 1, 1, 0.5],
            y: [0, 40, 80, 120],
            rotate: [p.rotate, p.rotate + 120, p.rotate + 240],
            x: p.id % 2 === 0 ? [0, 12, -8, 4] : [0, -12, 8, -4],
          }}
          transition={{
            duration: 4,
            delay: p.delay,
            repeat: Infinity,
            repeatDelay: 1.2,
            ease: "easeOut",
          }}
        >
          {p.shape === "heart" && <DoodleHeart size={p.size} />}
          {p.shape === "star" && <HandDrawnStar size={p.size} />}
        </motion.span>
      ))}
    </div>
  );
}
