const TRACE_COLOR = "#7FD2C8";
const TRACE_GLOW = "#A8E4DD";

const LEFT_PATHS = [
  "M 32 0 L 32 130 L 58 156 L 58 320 L 84 346 L 84 510 L 38 552 L 38 700 L 64 728 L 64 780",
  "M 58 156 L 102 156",
  "M 84 346 L 118 346",
  "M 38 552 L 12 552 L 12 612",
  "M 64 728 L 96 728",
];

const LEFT_DOTS = [
  { cx: 32, cy: 2, r: 2.6 },
  { cx: 58, cy: 156, r: 2.4 },
  { cx: 102, cy: 156, r: 3 },
  { cx: 84, cy: 346, r: 2.4 },
  { cx: 118, cy: 346, r: 3 },
  { cx: 38, cy: 552, r: 2.4 },
  { cx: 12, cy: 612, r: 2.5 },
  { cx: 64, cy: 728, r: 2.4 },
  { cx: 96, cy: 728, r: 3 },
];

const RIGHT_PATHS = [
  "M 28 0 L 28 200 L 52 226 L 52 390 L 80 416 L 80 600 L 34 642 L 34 820",
  "M 52 226 L 98 226",
  "M 80 416 L 112 416",
  "M 34 642 L 8 642 L 8 712",
];

const RIGHT_DOTS = [
  { cx: 28, cy: 4, r: 2.5 },
  { cx: 52, cy: 226, r: 2.4 },
  { cx: 98, cy: 226, r: 3 },
  { cx: 80, cy: 416, r: 2.4 },
  { cx: 112, cy: 416, r: 2.6 },
  { cx: 34, cy: 642, r: 2.4 },
  { cx: 8, cy: 712, r: 2.5 },
  { cx: 34, cy: 820, r: 3 },
];

const TILE_COUNT = 12;
const CYCLE_DUR = 9;

type TraceTileProps = {
  index: number;
  height: number;
  paths: readonly string[];
  dots: readonly { cx: number; cy: number; r: number }[];
  side: "left" | "right";
};

function TraceTile({ index, height, paths, dots, side }: TraceTileProps) {
  const filterId = `trace-glow-${side}-${index}`;
  const stagger = (index * 0.85) % CYCLE_DUR;
  const begin = `-${stagger}s`;

  return (
    <svg
      width="130"
      height={height}
      viewBox={`0 0 130 ${height}`}
      xmlns="http://www.w3.org/2000/svg"
      className="block"
    >
      <defs>
        <filter id={filterId} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g
        fill="none"
        stroke={TRACE_COLOR}
        strokeWidth="0.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#${filterId})`}
        opacity="0.55"
      >
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength={1}
            strokeDasharray="1 1.001"
            strokeDashoffset={1}
          >
            <animate
              attributeName="stroke-dashoffset"
              values="1; 0; 0; -1; -1"
              keyTimes="0; 0.22; 0.6; 0.82; 1"
              dur={`${CYCLE_DUR}s`}
              repeatCount="indefinite"
              begin={begin}
              calcMode="spline"
              keySplines="0.45 0 0.55 1; 0 0 1 1; 0.45 0 0.55 1; 0 0 1 1"
            />
          </path>
        ))}
      </g>

      <g fill={TRACE_GLOW} filter={`url(#${filterId})`} opacity="0.7">
        {dots.map((dot, i) => (
          <circle key={i} cx={dot.cx} cy={dot.cy} r={dot.r * 0.8} opacity="0">
            <animate
              attributeName="opacity"
              values="0; 0; 0.85; 0.85; 0; 0"
              keyTimes="0; 0.28; 0.42; 0.6; 0.78; 1"
              dur={`${CYCLE_DUR}s`}
              repeatCount="indefinite"
              begin={begin}
            />
            <animate
              attributeName="r"
              values={`${dot.r * 0.5}; ${dot.r * 0.5}; ${dot.r * 0.85}; ${dot.r * 0.85}; ${dot.r * 0.5}`}
              keyTimes="0; 0.28; 0.42; 0.7; 0.85"
              dur={`${CYCLE_DUR}s`}
              repeatCount="indefinite"
              begin={begin}
            />
          </circle>
        ))}
      </g>
    </svg>
  );
}

export function TechTraces() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-y-0 left-0 hidden w-[130px] flex-col lg:flex">
        {Array.from({ length: TILE_COUNT }).map((_, i) => (
          <TraceTile
            key={`l-${i}`}
            index={i}
            height={780}
            paths={LEFT_PATHS}
            dots={LEFT_DOTS}
            side="left"
          />
        ))}
      </div>

      <div
        className="absolute inset-y-0 right-0 hidden w-[130px] flex-col lg:flex"
        style={{ transform: "scaleX(-1)" }}
      >
        {Array.from({ length: TILE_COUNT }).map((_, i) => (
          <TraceTile
            key={`r-${i}`}
            index={i}
            height={820}
            paths={RIGHT_PATHS}
            dots={RIGHT_DOTS}
            side="right"
          />
        ))}
      </div>
    </div>
  );
}
