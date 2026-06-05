import { motion } from "framer-motion";
import { OmerCharacter } from "../characters/OmerCharacter";
import { AlinCharacter } from "../characters/AlinCharacter";
import { CoffeeShopIllustration } from "../illustrations/IllustrationAssets";
import { FloatingMusicNotes } from "../illustrations/HandDrawnElements";

export function WalkingToCafeScene() {
  return (
    <motion.div
      className="walking-cafe-scene"
      aria-hidden
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <CoffeeShopIllustration className="cafe-illustration" />

      <div className="cafe-walkers">
        <OmerCharacter pose="back" size={54} />
        <svg viewBox="0 0 24 10" width="20" height="8" aria-hidden className="hand-hold">
          <path d="M2 6 Q12 3 22 6" fill="none" stroke="#c4956a" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <AlinCharacter pose="back" size={54} />
      </div>

      <FloatingMusicNotes count={3} />
    </motion.div>
  );
}
