import { useMemo, useState } from "react";
import { WalkingPerson } from "./WalkingPerson";

interface WalkerConfig {
  id: number;
  startX: number;
  startY: number;
  driftX: number;
  driftY: number;
  headingDeg: number;
  durationSec: number;
  stepDurationSec: number;
  delaySec: number;
  scale: number;
  // 👉 ADDED: Short thought/comment themed around events, gathering, togetherness, and creation
  quote: string;
}

interface CrowdBackdropProps {
  count?: number;
}

// 👉 ADDED: Varied short comments for each walker about events, gathering, being together, and creating
const walkerQuotes = [
  "Good things start when people gather.",
  "Every idea grows better together.",
  "Step into the moment and create.",
  "Shared energy turns an event into a memory.",
  "Here for the sparks, talks, and new faces.",
  "Creating something worth showing up for.",
  "Being together makes the room come alive.",
  "One conversation can change the whole day.",
  "Gather curious minds, see what unfolds.",
  "Little moments, big shared inspiration.",
  "Building community one meetup at a time.",
  "Show up open—good stories happen here.",
];

export function CrowdBackdrop({ count = 24 }: CrowdBackdropProps) {
  // 👉 ADDED: Track which walker's cloud outline comment is currently popped up
  const [activeWalkerId, setActiveWalkerId] = useState<number | null>(null);

  const walkers = useMemo<WalkerConfig[]>(() => {
    return Array.from({ length: count }, (_, index) => {
      const seed1 = Math.sin(index * 12.9898) * 43758.5453;
      const r1 = seed1 - Math.floor(seed1);

      const seed2 = Math.sin(index * 78.233) * 24634.6345;
      const r2 = seed2 - Math.floor(seed2);

      const seed3 = Math.sin(index * 39.425) * 19341.1234;
      const r3 = seed3 - Math.floor(seed3);

      const seed4 = Math.sin(index * 91.713) * 58213.9871;
      const r4 = seed4 - Math.floor(seed4);

      const startX = 6 + Math.round(r1 * 88);
      const startY = 16 + Math.round(r2 * 68);

      const angleRad = r3 * Math.PI * 2;
      const distancePx = 90 + r4 * 120;
      const driftX = Math.round(Math.cos(angleRad) * distancePx);
      const driftY = Math.round(Math.sin(angleRad) * distancePx);
      const headingDeg = Math.round((angleRad * 180) / Math.PI - 90);

      return {
        id: index,
        startX,
        startY,
        driftX,
        driftY,
        headingDeg,
        durationSec: 20 + Math.round(r4 * 16),
        stepDurationSec: Number((0.7 + r3 * 0.35).toFixed(2)),
        delaySec: Number((r2 * -12).toFixed(2)),
        scale: Number((0.9 + r1 * 0.25).toFixed(2)),
        quote: walkerQuotes[index % walkerQuotes.length],
      };
    });
  }, [count]);

  function handleWalkerClick(walkerId: number) {
    setActiveWalkerId((prevId) => (prevId === walkerId ? null : walkerId));
  }

  return (
    // 👉 EDITED: Enabled clicks on walkers while keeping empty background areas pass-through
    <div
      onClick={() => setActiveWalkerId(null)}
      className="pointer-events-none absolute inset-x-0 top-20 bottom-20 z-0 overflow-visible"
    >
      {/* 👉 EDITED: Renamed CSS keyframes and classes to eventora-* */}
      <style>{`
        @keyframes eventoraFootStepA {
          0%, 100% {
            transform: translateY(-2.4px);
          }
          50% {
            transform: translateY(2.4px);
          }
        }

        @keyframes eventoraFootStepB {
          0%, 100% {
            transform: translateY(2.4px);
          }
          50% {
            transform: translateY(-2.4px);
          }
        }

        @keyframes eventoraWalkerDrift {
          0% {
            transform: translate3d(0px, 0px, 0) rotate(var(--walker-heading)) scale(var(--walker-scale));
          }
          50% {
            transform: translate3d(var(--drift-x), var(--drift-y), 0) rotate(var(--walker-heading)) scale(var(--walker-scale));
          }
          100% {
            transform: translate3d(0px, 0px, 0) rotate(var(--walker-heading)) scale(var(--walker-scale));
          }
        }

        @keyframes eventoraCloudPop {
          0% {
            opacity: 0;
            transform: translate(-50%, 6px) scale(0.92);
          }
          100% {
            opacity: 1;
            transform: translate(-50%, 0px) scale(1);
          }
        }

        .eventora-foot-left {
          transform-box: fill-box;
          transform-origin: center;
          animation: eventoraFootStepA var(--step-duration, 0.8s) ease-in-out infinite;
        }

        .eventora-foot-right {
          transform-box: fill-box;
          transform-origin: center;
          animation: eventoraFootStepB var(--step-duration, 0.8s) ease-in-out infinite;
        }

        .eventora-walker {
          position: absolute;
          pointer-events: auto;
          will-change: transform;
          animation: eventoraWalkerDrift var(--drift-duration, 24s) ease-in-out var(--drift-delay, 0s) infinite;
        }

        .eventora-cloud-bubble {
          animation: eventoraCloudPop 0.24s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {walkers.map((walker) => {
        const isSelected = activeWalkerId === walker.id;

        return (
          <div
            key={walker.id}
            className="eventora-walker"
            style={
              {
                left: `${walker.startX}%`,
                top: `${walker.startY}%`,
                zIndex: isSelected ? 30 : 1,
                "--drift-x": `${walker.driftX}px`,
                "--drift-y": `${walker.driftY}px`,
                "--walker-heading": `${walker.headingDeg}deg`,
                "--walker-scale": walker.scale,
                "--drift-duration": `${walker.durationSec}s`,
                "--drift-delay": `${walker.delaySec}s`,
                "--step-duration": `${walker.stepDurationSec}s`,
              } as React.CSSProperties
            }
          >
            {/* 👉 ADDED: Larger, puffier transparent cloud outline with readable text above the head */}
            {isSelected && (
              <div
                style={{
                  transform: `translate(-50%, 0) rotate(${-walker.headingDeg}deg) scale(${1 / walker.scale})`,
                }}
                className="eventora-cloud-bubble pointer-events-auto absolute bottom-8 left-1/2 z-40 flex w-72 flex-col items-center bg-transparent sm:w-80"
              >
                {/* 👉 EDITED: Bigger puffy cloud container and larger text for easy reading */}
                <div className="relative flex min-h-28 w-full items-center justify-center px-7 py-5 text-center sm:min-h-32 sm:px-8">
                  <svg
                    viewBox="0 0 320 128"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                  >
                    <path
                      d="M52 104C28 104 12 90 14 68C6 54 14 34 34 30C42 12 68 8 88 20C102 6 132 6 148 18C164 4 196 4 214 18C234 8 262 12 272 30C294 34 306 54 298 70C306 90 290 104 266 104H52Z"
                      stroke="rgba(17, 17, 17, 0.78)"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>

                  <p className="relative z-10 whitespace-normal text-sm font-medium leading-snug text-black/90 sm:text-[15px]">
                    {walker.quote}
                  </p>
                </div>

                {/* 👉 ADDED: Two transparent thought circles above the walker's head */}
                <div className="mt-0.5 flex flex-col items-center gap-1.5 bg-transparent">
                  <span
                    aria-hidden="true"
                    className="block h-2.5 w-2.5 rounded-full border border-black/75 bg-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="block h-1.5 w-1.5 rounded-full border border-black/70 bg-transparent"
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              aria-label={`Hear a thought from event walker ${walker.id + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                handleWalkerClick(walker.id);
              }}
              className="block cursor-pointer rounded-full bg-transparent focus:outline-none"
            >
              <WalkingPerson interactive />
            </button>
          </div>
        );
      })}
    </div>
  );
}