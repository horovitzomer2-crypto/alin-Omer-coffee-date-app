import { motion } from "framer-motion";

export function CoffeeSteam({ x, delay = 0 }) {
  return (
    <g transform={`translate(${x}, 0)`} aria-hidden>
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d={`M${i * 3} 18 Q${-2 + i} 12 ${i * 2} 6 Q${4 + i} 0 ${i * 3} -4`}
          fill="none"
          stroke="#1a1512"
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity="0.2"
          animate={{
            y: [0, -5, 0],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 2.8 + i * 0.4,
            repeat: Infinity,
            delay: delay + i * 0.35,
            ease: "easeInOut",
          }}
        />
      ))}
    </g>
  );
}

export function AnimatedSunset({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="sunset-animate-wrap"
    >
      <motion.div
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="sunset-zoom"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
