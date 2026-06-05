import { motion } from "framer-motion";
import { OmerCharacter } from "../characters/OmerCharacter";
import { AlinCharacter } from "../characters/AlinCharacter";
import { MoonSurface } from "./MoonSurface";
import { HandDrawnPlanet, HandDrawnShootingStar } from "../illustrations/HandDrawnElements";
import { WalkingToCafeScene } from "./WalkingToCafeScene";
import { GroundSparkles } from "../decor/GroundSparkles";

const proximity = {
  3: { gap: 28, size: 86, pose: "walking" },
  4: { gap: 14, size: 68, pose: "standing" },
};

function CouplePair({ step, className = "" }) {
  const config = proximity[step] || proximity[3];

  return (
    <motion.div
      className={`couple-pair ${className}`}
      initial={false}
      animate={{ gap: config.gap }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      style={{ gap: config.gap }}
    >
      <motion.div
        key={`omer-${step}`}
        initial={{ x: step === 3 ? -40 : -16, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.1 }}
      >
        <OmerCharacter pose={config.pose} size={config.size} />
      </motion.div>
      <motion.div
        key={`alin-${step}`}
        initial={{ x: step === 3 ? 40 : 16, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.1 }}
      >
        <AlinCharacter pose={config.pose} size={config.size} />
      </motion.div>
    </motion.div>
  );
}

export function SplitMoonsScene() {
  return (
    <div className="split-moons">
      <motion.div
        className="moon-stand left moon-halo-left"
        initial={{ x: -30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <MoonSurface />
        <div className="char-on-moon">
          <OmerCharacter pose="standing" size={78} />
        </div>
      </motion.div>
      <motion.div
        className="moon-stand right peach-halo"
        initial={{ x: 30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.35 }}
      >
        <MoonSurface variant="peach" />
        <div className="char-on-moon">
          <AlinCharacter pose="standing" size={78} />
        </div>
      </motion.div>
    </div>
  );
}

export function CharacterScene({ step }) {
  if (step === 2) {
    return (
      <div className="character-scene question-scene">
        <HandDrawnShootingStar />
        <HandDrawnPlanet variant="small" className="planet-top-right" />
        <HandDrawnPlanet variant="saturn" className="planet-distant-saturn" />
      </div>
    );
  }

  if (step === 5) {
    return (
      <div className="character-scene proximity-scene step-5">
        <WalkingToCafeScene />
      </div>
    );
  }

  if (step === 0) {
    return (
      <motion.div
        className="character-scene intro-scene"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <HandDrawnPlanet variant="small" className="planet-float-left" />
        <HandDrawnPlanet variant="saturn" className="planet-distant-right" />
        <div className="moon-stand alone moon-halo-left">
          <MoonSurface />
          <motion.div
            className="char-on-moon"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <OmerCharacter pose="standing" size={96} />
          </motion.div>
        </div>
      </motion.div>
    );
  }

  if (step === 3) {
    return (
      <div className="character-scene celebrate-scene">
        <CouplePair step={3} />
        <MoonSurface className="ground-line" />
        <GroundSparkles count={4} />
      </div>
    );
  }

  return null;
}
