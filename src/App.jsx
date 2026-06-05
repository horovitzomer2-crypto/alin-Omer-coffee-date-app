import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { FloatingStars, ConfettiPieces, FloatingHearts } from "./components/decor/FloatingDecor";
import { AmbientGlow } from "./components/decor/AmbientGlow";
import { FloatingDoodles, BigDoodleHeart } from "./components/decor/FloatingDoodles";
import {
  FloatingMusicNotes,
  SurpriseThumb,
  DoodleHeart,
  HandDrawnCalendar,
  HandDrawnSparkles,
  MusicNote,
} from "./components/illustrations/HandDrawnElements";
import { CharacterScene, SplitMoonsScene } from "./components/scenes/CharacterScene";
import { CoffeeTableScene } from "./components/scenes/CoffeeTableScene";
import { DateTimePicker, formatScheduleSummary, formatOptionLine, getNextSevenDays } from "./components/DateTimePicker";
import "./style.css";

const spotThumbs = {
  "Surprise me": SurpriseThumb,
};

const spots = [
  {
    name: "Fugazi",
    vibe: "Underground vibes, good music, amazing coffee.",
    emoji: "☕",
    image: "/cafes/fugazi.png",
    link: "https://www.instagram.com/fugazi.tlv/",
    linkLabel: "Instagram",
  },
  {
    name: "Ada Lewinsky Cafe",
    vibe: "Beautiful aesthetics, local charm, great coffee.",
    emoji: "☕",
    image: "/cafes/ada-lewinsky.png",
    link: "https://www.instagram.com/adacafes/",
    linkLabel: "Instagram",
  },
  {
    name: "Surprise me",
    vibe: "You pick, I'll love it.",
    emoji: "?",
  },
];

const emptySchedule = () => [
  { date: "", time: "" },
  { date: "", time: "" },
  { date: "", time: "" },
];

const NO_CAPTIONS = [
  "Oh you probobly pressed this by mistake",
  "Sorry try again",
  "The yes button is the upper one Alin:)",
  "No you're confused this button says ״לא״ ",
];

const pageTransition = {
  initial: { opacity: 0, y: 28, scale: 0.98, filter: "blur(3px)" },
  animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, y: -20, scale: 0.99, filter: "blur(3px)" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};

const finalStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.35 },
  },
};

const finalItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function MusicToggle({ playing, setPlaying }) {
  return (
    <button
      className={`music ${playing ? "is-on" : "is-off"}`}
      onClick={() => setPlaying(!playing)}
      aria-label="music"
    >
      <motion.span
        className="music-icon"
        animate={playing ? { y: [0, -2, 0], rotate: [0, 6, 0] } : { y: 0, rotate: 0 }}
        transition={playing ? { duration: 2.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
      >
        <MusicNote size={14} />
      </motion.span>
      <span>{playing ? "on" : "off"}</span>
    </button>
  );
}

const WHATSAPP_PHONE = "972525777023";

function Dots({ step }) {
  return (
    <div className="dots">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((d) => (
        <motion.span
          key={d}
          className={d <= step ? "active" : ""}
          animate={{
            scale: d <= step ? 1.25 : 1,
            opacity: d <= step ? 1 : 0.3,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}

const glowByStep = {
  0: "default",
  1: "warm",
  2: "peach",
  3: "celebrate",
  4: "default",
  5: "warm",
  6: "warm",
  7: "sunset",
};

function Page({ children, step, playing, setPlaying, showConfetti = false, showHearts = false, minimalDecor = false }) {
  return (
    <motion.div className="page" {...pageTransition}>
      <AmbientGlow variant={glowByStep[step] || "default"} />
      <Dots step={step} />
      <MusicToggle playing={playing} setPlaying={setPlaying} />
      {!minimalDecor && (
        <>
          <FloatingStars count={step === 2 ? 6 : step === 3 ? 5 : step === 7 ? 4 : 4} />
          <FloatingMusicNotes count={step <= 2 ? 2 : step === 6 ? 3 : 2} />
          <FloatingDoodles count={step === 1 || step === 2 ? 4 : 2} />
        </>
      )}
      {showHearts && <FloatingHearts count={step === 7 ? 5 : 4} />}
      <ConfettiPieces active={showConfetti} />
      {children}
    </motion.div>
  );
}

function App() {
  const [step, setStep] = useState(0);
  const [spot, setSpot] = useState("");
  const [beachWorkout, setBeachWorkout] = useState(null);
  const [time, setTime] = useState("");
  const [scheduleOptions, setScheduleOptions] = useState(emptySchedule);
  const [playing, setPlaying] = useState(true);
  const [isShaking, setIsShaking] = useState(false);
  const [noCaption, setNoCaption] = useState(null);
  const [noCaptionKey, setNoCaptionKey] = useState(0);
  const noCaptionIndex = useRef(0);

  const appOpenedAt = useMemo(() => new Date(), []);
  const availableDays = useMemo(() => getNextSevenDays(appOpenedAt), [appOpenedAt]);

  useEffect(() => {
    if (step === 3) {
      const colors = ["#d4845f", "#e8b84a", "#c4956a", "#f5e6d3", "#eec4ad", "#1a1512"];
      const fire = (opts) =>
        confetti({
          ...opts,
          colors,
          disableForReducedMotion: true,
          ticks: 220,
          gravity: 0.9,
          scalar: 0.9,
        });

      fire({ particleCount: 80, spread: 60, origin: { y: 0.5, x: 0.25 } });
      setTimeout(() => fire({ particleCount: 70, spread: 70, origin: { y: 0.55, x: 0.75 } }), 150);
      setTimeout(() => fire({ particleCount: 60, spread: 90, origin: { y: 0.42, x: 0.5 } }), 300);
      setTimeout(() => fire({ particleCount: 40, spread: 100, origin: { y: 0.65, x: 0.5 } }), 500);
    }

    if (step === 7) {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.62 },
        colors: ["#d4845f", "#e8b84a", "#c4956a", "#f5e6d3"],
        disableForReducedMotion: true,
      });
    }
  }, [step]);

  useEffect(() => {
    if (step !== 2) setNoCaption(null);
  }, [step]);

  useEffect(() => {
    if (!noCaption) return;
    const timer = setTimeout(() => setNoCaption(null), 3200);
    return () => clearTimeout(timer);
  }, [noCaption]);

  const next = () => setStep((s) => Math.min(s + 1, 7));

  const handleNo = () => {
    setIsShaking(true);
    const message = NO_CAPTIONS[noCaptionIndex.current];
    noCaptionIndex.current = (noCaptionIndex.current + 1) % NO_CAPTIONS.length;
    setNoCaption(message);
    setNoCaptionKey((k) => k + 1);
  };

  const scheduleSummary = useMemo(
    () => formatScheduleSummary(scheduleOptions),
    [scheduleOptions]
  );

  const whatsappText = useMemo(() => {
    const selectedSpot = spot || "Surprise me";
    const selectedTime = time || scheduleSummary || "—";
    const workoutLine =
      beachWorkout === true
        ? "Morning beach workout: Yes 🏖️"
        : beachWorkout === false
          ? "Morning beach workout: No"
          : "";
    const lines = ["I say yes ☕", `Spot: ${selectedSpot}`];
    if (workoutLine) lines.push(workoutLine);
    lines.push(`Times:\n${selectedTime}`);
    return encodeURIComponent(lines.join("\n"));
  }, [spot, beachWorkout, time, scheduleSummary]);

  const confirmSchedule = () => {
    setTime(formatScheduleSummary(scheduleOptions));
    next();
  };

  const canConfirmSchedule = scheduleOptions.some((opt) => opt.date && opt.time);

  return (
    <div className="app">
      <motion.div
        className="phone"
        animate={
          isShaking
            ? {
                x: [0, -16, 16, -14, 14, -10, 10, -6, 6, 0],
                rotate: [0, -2.5, 2.5, -2, 2, -1, 1, 0],
              }
            : { x: 0, rotate: 0 }
        }
        transition={{ duration: 0.55, ease: "easeInOut" }}
        onAnimationComplete={() => setIsShaking(false)}
      >
        <AnimatePresence mode="wait">
          {step === 0 && (
            <Page key="0" step={0} playing={playing} setPlaying={setPlaying}>
              <div className="screen screen-intro">
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.6 }}
                >
                  Hi Alin{" "}
                  <span className="heart inline-heart">
                    <DoodleHeart size={32} />
                  </span>
                </motion.h1>
                <CharacterScene step={0} />
                <motion.button
                  onClick={next}
                  className="primary dark"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Continue →
                </motion.button>
              </div>
            </Page>
          )}

          {step === 1 && (
            <Page key="1" step={1} playing={playing} setPlaying={setPlaying}>
              <div className="screen screen-split">
                <div className="split-copy">
                  <motion.p
                    className="split-lead"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                  >
                    I know we've
                    <br />
                    never met.
                  </motion.p>
                  <motion.p
                    className="split-body"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.6 }}
                  >
                    But based on our conversations,
                    <br />
                    I think it would be fun to change that.
                  </motion.p>
                </div>
                <SplitMoonsScene />
                <motion.button
                  onClick={next}
                  className="primary dark bottom-btn"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  One more thing →
                </motion.button>
              </div>
            </Page>
          )}

          {step === 2 && (
            <Page key="2" step={2} playing={playing} setPlaying={setPlaying}>
              <div className="screen screen-question">
                <CharacterScene step={2} />
                <div className="question-copy">
                  <motion.h2
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    I'd love to
                    <br />
                    get to know you.
                  </motion.h2>
                  <motion.div
                    className="heart big"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.25, type: "spring", stiffness: 260 }}
                  >
                    <BigDoodleHeart />
                  </motion.div>
                  <motion.h2
                    className="smallH"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                  >
                    Would you like
                    <br />
                    to go on a
                    <br />
                    <span>coffee date</span>
                    <br />
                    with me?
                  </motion.h2>
                </div>
                <div className="question-actions">
                  <motion.button
                    onClick={next}
                    className="primary peach yes-btn question-btn"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileTap={{ scale: 0.98 }}
                    whileHover={{ y: -2 }}
                  >
                    Yes ☕
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={handleNo}
                    className="question-no"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    aria-label="No — not really an option"
                  >
                    No
                  </motion.button>
                </div>

                <AnimatePresence>
                  {noCaption && (
                    <motion.div
                      key={noCaptionKey}
                      className="no-caption-popup"
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 12, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p>{noCaption}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Page>
          )}

          {step === 3 && (
            <Page key="3" step={3} playing={playing} setPlaying={setPlaying} showConfetti showHearts>
              <div className="screen screen-celebrate">
                <motion.div
                  className="celebrate-copy"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.7 }}
                >
                  <h1>Amazing.</h1>
                  <p>Now comes the important part.</p>
                </motion.div>
                <CharacterScene step={3} />
                <motion.button
                  onClick={next}
                  className="primary dark celebrate-btn"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75, duration: 0.5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Choose coffee →
                </motion.button>
              </div>
            </Page>
          )}

          {step === 4 && (
            <Page key="4" step={4} playing={playing} setPlaying={setPlaying} minimalDecor>
              <div className="screen screen-selector screen-spots">
                <div className="selector-copy">
                  <motion.h2
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                  >
                    Choose our
                    <br />
                    coffee spot
                  </motion.h2>
                  <motion.div
                    className="underline"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.25, type: "spring", stiffness: 200 }}
                  >
                    ♡
                  </motion.div>
                  <div className="choices">
                    {spots.map((s, i) => (
                      <motion.button
                        key={s.name}
                        onClick={() => {
                          setSpot(s.name);
                          next();
                        }}
                        className={`choice ${s.name === "Surprise me" ? "surprise" : ""}`}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.08 }}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <div className="thumb">
                          {s.image ? (
                            <img src={s.image} alt="" className="thumb-photo" draggable={false} loading="lazy" />
                          ) : spotThumbs[s.name] ? (
                            React.createElement(spotThumbs[s.name])
                          ) : (
                            s.emoji
                          )}
                        </div>
                        <div className="choice-body">
                          <strong>
                            {s.name} {s.emoji}
                          </strong>
                          <p>{s.vibe}</p>
                          {s.link && (
                            <a
                              href={s.link}
                              target="_blank"
                              rel="noreferrer"
                              className="choice-link"
                              onClick={(e) => e.stopPropagation()}
                            >
                              View on {s.linkLabel || "Instagram"} →
                            </a>
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </Page>
          )}

          {step === 5 && (
            <Page key="5" step={5} playing={playing} setPlaying={setPlaying}>
              <div className="screen screen-question screen-upgrade">
                <div className="question-copy upgrade-copy">
                  <motion.h2
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    Would you like to upgrade
                    <br />
                    the offer for free,
                  </motion.h2>
                  <motion.div
                    className="heart big"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.25, type: "spring", stiffness: 260 }}
                  >
                    <BigDoodleHeart />
                  </motion.div>
                  <motion.h2
                    className="smallH"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                  >
                    with a morning beach
                    <br />
                    <span>workout</span>
                    <br />
                    before the coffee?
                  </motion.h2>
                </div>
                <div className="question-actions upgrade-actions">
                  <motion.button
                    onClick={() => {
                      setBeachWorkout(true);
                      next();
                    }}
                    className="primary peach yes-btn question-btn"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileTap={{ scale: 0.98 }}
                    whileHover={{ y: -2 }}
                  >
                    Yes 🏖️
                  </motion.button>
                  <motion.button
                    onClick={() => {
                      setBeachWorkout(false);
                      next();
                    }}
                    className="question-no upgrade-no"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    No thanks
                  </motion.button>
                </div>
              </div>
            </Page>
          )}

          {step === 6 && (
            <Page key="6" step={6} playing={playing} setPlaying={setPlaying}>
              <div className="screen screen-selector screen-scheduler">
                <CharacterScene step={5} />
                <div className="selector-copy scheduler-copy">
                  <motion.h2
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                  >
                    When works
                    <br />
                    for you?
                  </motion.h2>
                  <motion.div
                    className="underline"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.25, type: "spring", stiffness: 200 }}
                  >
                    ♡
                  </motion.div>

                  <DateTimePicker
                    options={scheduleOptions}
                    setOptions={setScheduleOptions}
                    availableDays={availableDays}
                  />

                  <motion.button
                    onClick={confirmSchedule}
                    className="primary dark schedule-btn"
                    disabled={!canConfirmSchedule}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: canConfirmSchedule ? 1 : 0.45, y: 0 }}
                    transition={{ delay: 0.4 }}
                    whileTap={canConfirmSchedule ? { scale: 0.98 } : {}}
                  >
                    Continue →
                  </motion.button>
                </div>
              </div>
            </Page>
          )}

          {step === 7 && (
            <Page key="7" step={7} playing={playing} setPlaying={setPlaying}>
              <div className="screen screen-final">
                <CoffeeTableScene expanded />
                <motion.div
                  className="final-copy"
                  variants={finalStagger}
                  initial="hidden"
                  animate="show"
                >
                  <motion.h1 variants={finalItem}>Perfect!</motion.h1>
                  <motion.p variants={finalItem}>It's a date.♡</motion.p>
                  <motion.div className="summary schedule-summary" variants={finalItem}>
                    <span>
                      <HandDrawnSparkles size={16} /> {spot || "Surprise me"}
                    </span>
                    {beachWorkout === true && (
                      <span>🏖️ Morning beach workout before coffee</span>
                    )}
                    {scheduleOptions.map((opt, i) => {
                      const line = formatOptionLine(opt, i);
                      if (!line) return null;
                      return (
                        <span key={i}>
                          <HandDrawnCalendar size={16} /> {line.replace(/^Option \d+: /, "")}
                        </span>
                      );
                    })}
                  </motion.div>
                  <motion.a
                    variants={finalItem}
                    className="primary peach link"
                    href={`https://wa.me/${WHATSAPP_PHONE}?text=${whatsappText}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Send Omer your answer
                  </motion.a>
                  <motion.small variants={finalItem}>
                    Looking forward to meeting you, Alin.
                    <br />
                    – Omer
                  </motion.small>
                </motion.div>
              </div>
            </Page>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
