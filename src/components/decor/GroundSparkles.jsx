import { motion } from "framer-motion";
import { SparkleStar } from "../illustrations/HandDrawnElements";

const sparks = [
  { left: "18%", bottom: "12%", size: 10, delay: 0 },
  { left: "42%", bottom: "8%", size: 12, delay: 0.4 },
  { left: "62%", bottom: "14%", size: 9, delay: 0.8 },
  { left: "78%", bottom: "10%", size: 11, delay: 0.2 },
  { left: "30%", bottom: "18%", size: 8, delay: 1.1 },
  { left: "55%", bottom: "16%", size: 10, delay: 0.6 },
];

export function GroundSparkles({ count = 5 }) {
  return (
    <div className="ground-sparkles" aria-hidden>
      {sparks.slice(0, count).map((s, i) => (
        <motion.div
          key={i}
          className="ground-spark"
          style={{ left: s.left, bottom: s.bottom }}
          animate={{
            y: [0, -8, 0],
            opacity: [0.15, 0.45, 0.15],
            scale: [0.9, 1.1, 0.9],
          }}
          transition={{
            duration: 3.5 + i * 0.3,
            repeat: Infinity,
            delay: s.delay,
            ease: "easeInOut",
          }}
        >
          <SparkleStar size={s.size} />
        </motion.div>
      ))}
    </div>
  );
}
