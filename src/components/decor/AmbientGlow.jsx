import { motion } from "framer-motion";

export function AmbientGlow({ variant = "default" }) {
  const colors = {
    default: "radial-gradient(ellipse 80% 60% at 50% 80%, rgba(240, 196, 168, 0.18) 0%, transparent 70%)",
    warm: "radial-gradient(ellipse 90% 70% at 50% 90%, rgba(232, 168, 130, 0.22) 0%, transparent 65%)",
    peach: "radial-gradient(ellipse 70% 50% at 50% 60%, rgba(212, 132, 95, 0.12) 0%, transparent 70%)",
    sunset: "radial-gradient(ellipse 100% 80% at 50% 0%, rgba(245, 212, 176, 0.35) 0%, transparent 60%)",
    celebrate: "radial-gradient(ellipse 90% 70% at 50% 50%, rgba(232, 184, 74, 0.1) 0%, rgba(212, 132, 95, 0.08) 40%, transparent 70%)",
  };

  return (
    <motion.div
      className={`ambient-glow ${variant}`}
      style={{ background: colors[variant] || colors.default }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      aria-hidden
    />
  );
}
