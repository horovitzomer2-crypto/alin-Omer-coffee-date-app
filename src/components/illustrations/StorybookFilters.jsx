/** Shared SVG defs for editorial / watercolor storybook look */
export function StorybookDefs({ uid = "sb" }) {
  return (
    <defs>
      <filter id={`${uid}-paper`} x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" result="noise" />
        <feColorMatrix type="saturate" values="0" in="noise" result="gray" />
        <feBlend in="SourceGraphic" in2="gray" mode="multiply" result="blend" />
        <feComponentTransfer in="blend">
          <feFuncA type="linear" slope="0.08" />
        </feComponentTransfer>
      </filter>
      <filter id={`${uid}-softShadow`} x="-20%" y="-10%" width="140%" height="130%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#42210f" floodOpacity="0.12" />
      </filter>
    </defs>
  );
}

export const ink = "#1f1916";
export const inkSoft = "#3d3530";
