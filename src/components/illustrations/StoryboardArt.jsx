const ART = {
  0: "/illustrations/panels/heygen/panel-intro-art-3x.png",
  1: "/illustrations/panels/heygen/panel-split-art-3x.png",
  2: "/illustrations/panels/heygen/panel-question-art-3x.png",
  3: "/illustrations/panels/heygen/panel-celebrate-art-3x.png",
  5: "/illustrations/panels/heygen/panel-walking-art-3x.png",
  "6table": "/illustrations/panels/heygen/panel-table-art-3x.png",
  "6balcony": "/illustrations/panels/heygen/panel-balcony-art-3x.png",
};

/**
 * Storyboard illustration layers — art-only PNGs from the reference storyboard.
 * React renders all copy and buttons; these are visual-only backgrounds.
 */
export function StoryboardArt({ step, variant, className = "" }) {
  const key = variant ? `${step}${variant}` : String(step);
  const src = variant ? ART[`${step}${variant}`] : ART[step];
  if (!src) return null;

  return (
    <div className={`storyboard-art storyboard-art-${key} ${className}`} aria-hidden>
      <img src={src} alt="" className="storyboard-panel-img" draggable={false} loading="eager" />
    </div>
  );
}
