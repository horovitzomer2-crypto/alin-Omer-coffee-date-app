import { motion } from "framer-motion";

const peach = "#d4845f";

const doodles = [
  { left: "4%", top: "22%", char: "+", size: 12, delay: 0 },
  { left: "92%", top: "30%", char: "×", size: 11, delay: 0.8 },
  { left: "8%", top: "68%", char: "+", size: 10, delay: 1.4 },
  { left: "88%", top: "72%", char: "+", size: 13, delay: 0.4 },
  { left: "48%", top: "85%", char: "×", size: 10, delay: 1.8 },
  { left: "78%", top: "12%", char: "+", size: 9, delay: 1.1 },
];

export function FloatingDoodles({ count = 4 }) {
  const items = doodles.slice(0, count);

  return (
    <div className="floating-doodles" aria-hidden>
      {items.map((d, i) => (
        <motion.span
          key={i}
          className="doodle-mark"
          style={{ left: d.left, top: d.top, fontSize: d.size }}
          animate={{
            y: [0, -6, 0],
            opacity: [0.2, 0.45, 0.2],
            rotate: [0, 8, 0],
          }}
          transition={{
            duration: 5 + i * 0.6,
            repeat: Infinity,
            delay: d.delay,
            ease: "easeInOut",
          }}
        >
          {d.char}
        </motion.span>
      ))}
    </div>
  );
}

export function BigDoodleHeart({ className = "" }) {
  return (
    <motion.div
      className={`big-doodle-heart ${className}`}
      initial={{ scale: 0, rotate: -8 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 14 }}
      aria-hidden
    >
      <svg viewBox="0 0 48 44" width="44" height="40">
        <path
          d="M24 38 C24 38 4 28 4 14 C4 6 10 2 16 2 C20 2 23 5 24 9 C25 5 28 2 32 2 C38 2 44 6 44 14 C44 28 24 38 24 38 Z"
          fill="none"
          stroke={peach}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M24 32 C24 32 10 24 10 14 C10 9 13 7 16 7 C18 7 21 9 22 12 C23 9 26 7 28 7 C31 7 34 9 34 14 C34 24 24 32 24 32 Z"
          fill={peach}
          opacity="0.15"
        />
      </svg>
    </motion.div>
  );
}
