import type { CSSProperties } from "react";

/* 👉 ADDED: Support switching between the default walking pose and a seated leg-swinging pose */
export type WalkingPersonPose = "walking" | "seated";

interface WalkingPersonProps {
  style?: CSSProperties;
  className?: string;
  /* 👉 ADDED: Optional pose prop defaulting to "walking" so existing usages stay unchanged */
  pose?: WalkingPersonPose;
  /* 👉 ADDED: Allow clickable walkers inside CrowdBackdrop while keeping decorative poses pointer-events-none */
  interactive?: boolean;
}

export function WalkingPerson({
  style,
  className = "",
  pose = "walking",
  interactive = false,
}: WalkingPersonProps) {
  const pointerClass = interactive ? "" : "pointer-events-none";

  {/* 👉 ADDED: Render a seated character casually swinging legs when pose="seated" */}
  if (pose === "seated") {
    return (
      <div
        style={style}
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <svg
          width="36"
          height="34"
          viewBox="0 0 36 34"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          {/* 👉 ADDED: Head and torso seated along the top edge */}
          <circle cx="16" cy="7" r="4.5" fill="#97ad8d" />
          <path
            d="M12.5 13C12.5 11.8 14 11.2 16 11.2C18 11.2 19.5 11.8 19.5 13V19.5H12.5V13Z"
            fill="#97ad8d"
          />
          {/* 👉 ADDED: Seated ledge/bench line right beneath the character */}
          <rect x="9" y="19.5" width="14" height="2.4" rx="1.2" fill="#97ad8d" />

          {/* 👉 ADDED: Left swinging leg pivoted at the knee */}
          <g className="eventora-seated-leg-left">
            <rect x="12.2" y="21" width="3" height="9.5" rx="1.5" fill="#97ad8d" />
            <ellipse cx="12.5" cy="31" rx="3.2" ry="1.6" fill="#97ad8d" />
          </g>

          {/* 👉 ADDED: Right swinging leg slightly offset in phase */}
          <g className="eventora-seated-leg-right">
            <rect x="17.2" y="21" width="3" height="9.5" rx="1.5" fill="#97ad8d" />
            <ellipse cx="17.5" cy="31" rx="3.2" ry="1.6" fill="#97ad8d" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      style={style}
      className={`${pointerClass} select-none ${className}`}
      aria-hidden={interactive ? undefined : true}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {/* 👉 EDITED: Updated foot animation class names to eventora-foot-* */}
        <ellipse
          cx="11"
          cy="19"
          rx="2.3"
          ry="4.2"
          fill="#111111"
          className="eventora-foot-left"
        />
        <ellipse
          cx="17"
          cy="19"
          rx="2.3"
          ry="4.2"
          fill="#111111"
          className="eventora-foot-right"
        />
        <circle cx="14" cy="12" r="5.2" fill="#111111" />
      </svg>
    </div>
  );
}