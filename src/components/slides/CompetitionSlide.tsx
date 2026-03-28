import type { CompetitionSlideData } from "@/lib/types";

interface CompetitionSlideProps {
  data: CompetitionSlideData;
}

const COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#a3a3a3"];

export function CompetitionSlide({ data }: CompetitionSlideProps) {
  const { competitionData } = data;
  const { xAxisLabel, yAxisLabel, competitors, ourPosition } = competitionData;

  // SVG coordinate system: 0,0 is top-left
  // score 0 = left/bottom, score 100 = right/top
  const CHART_SIZE = 280;
  const PADDING = 30;
  const INNER = CHART_SIZE - PADDING * 2;

  function toX(score: number) {
    return PADDING + (score / 100) * INNER;
  }

  function toY(score: number) {
    return PADDING + ((100 - score) / 100) * INNER;
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#111111] px-14 py-10">
      {/* Title */}
      <h2 className="mb-6 text-3xl font-bold text-white">
        Competitive Landscape
      </h2>

      <div className="flex flex-1 gap-10">
        {/* 2x2 Matrix */}
        <div className="flex items-center justify-center">
          <div className="relative">
            <svg
              width={CHART_SIZE + 40}
              height={CHART_SIZE + 40}
              viewBox={`-20 -20 ${CHART_SIZE + 40} ${CHART_SIZE + 40}`}
            >
              {/* Background quadrant shading */}
              <rect
                x={PADDING}
                y={PADDING}
                width={INNER / 2}
                height={INNER / 2}
                fill="rgba(255,255,255,0.01)"
              />
              <rect
                x={PADDING + INNER / 2}
                y={PADDING}
                width={INNER / 2}
                height={INNER / 2}
                fill="rgba(255,255,255,0.03)"
              />
              <rect
                x={PADDING}
                y={PADDING + INNER / 2}
                width={INNER / 2}
                height={INNER / 2}
                fill="rgba(255,255,255,0.01)"
              />
              <rect
                x={PADDING + INNER / 2}
                y={PADDING + INNER / 2}
                width={INNER / 2}
                height={INNER / 2}
                fill="rgba(255,255,255,0.01)"
              />

              {/* Grid lines */}
              <line
                x1={PADDING}
                y1={PADDING}
                x2={PADDING + INNER}
                y2={PADDING}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <line
                x1={PADDING}
                y1={PADDING + INNER}
                x2={PADDING + INNER}
                y2={PADDING + INNER}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <line
                x1={PADDING}
                y1={PADDING}
                x2={PADDING}
                y2={PADDING + INNER}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <line
                x1={PADDING + INNER}
                y1={PADDING}
                x2={PADDING + INNER}
                y2={PADDING + INNER}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />

              {/* Midpoint lines */}
              <line
                x1={PADDING + INNER / 2}
                y1={PADDING}
                x2={PADDING + INNER / 2}
                y2={PADDING + INNER}
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
              <line
                x1={PADDING}
                y1={PADDING + INNER / 2}
                x2={PADDING + INNER}
                y2={PADDING + INNER / 2}
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
                strokeDasharray="4,4"
              />

              {/* Competitor dots */}
              {competitors.map((comp, i) => (
                <g key={comp.name}>
                  <circle
                    cx={toX(comp.xScore)}
                    cy={toY(comp.yScore)}
                    r="8"
                    fill={COLORS[i % COLORS.length]}
                    fillOpacity="0.7"
                  />
                  <text
                    x={toX(comp.xScore)}
                    y={toY(comp.yScore) - 12}
                    textAnchor="middle"
                    fill="rgba(209,213,219,0.8)"
                    fontSize="9"
                    fontFamily="Inter, sans-serif"
                  >
                    {comp.name}
                  </text>
                </g>
              ))}

              {/* Our dot — larger, white */}
              <circle
                cx={toX(ourPosition.xScore)}
                cy={toY(ourPosition.yScore)}
                r="13"
                fill="#ffffff"
                fillOpacity="0.9"
              />
              <circle
                cx={toX(ourPosition.xScore)}
                cy={toY(ourPosition.yScore)}
                r="18"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeOpacity="0.3"
              />
              <text
                x={toX(ourPosition.xScore)}
                y={toY(ourPosition.yScore) - 22}
                textAnchor="middle"
                fill="white"
                fontSize="10"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
              >
                Us
              </text>

              {/* Axis labels */}
              {/* X axis label (bottom center) */}
              <text
                x={PADDING + INNER / 2}
                y={PADDING + INNER + 20}
                textAnchor="middle"
                fill="rgba(156,163,175,0.7)"
                fontSize="10"
                fontFamily="Inter, sans-serif"
              >
                {xAxisLabel} →
              </text>

              {/* Y axis label (left, rotated) */}
              <text
                x={-(PADDING + INNER / 2)}
                y={-10}
                textAnchor="middle"
                fill="rgba(156,163,175,0.7)"
                fontSize="10"
                fontFamily="Inter, sans-serif"
                transform="rotate(-90)"
              >
                ↑ {yAxisLabel}
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Competitor list */}
        <div className="flex flex-1 flex-col justify-center gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Competitor Analysis
          </p>
          {competitors.map((comp, i) => (
            <div
              key={comp.name}
              className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3"
            >
              <div
                className="mt-1 h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
              <div>
                <p className="text-sm font-semibold text-white">{comp.name}</p>
                <p className="text-xs text-gray-400">{comp.description}</p>
              </div>
            </div>
          ))}

          {/* Our advantage */}
          <div className="mt-2 flex items-start gap-3 rounded-xl border border-white/20 bg-white/[0.05] px-4 py-3">
            <div className="mt-1 h-3 w-3 shrink-0 rounded-full bg-white" />
            <div>
              <p className="text-sm font-semibold text-white">Us</p>
              <p className="text-xs text-gray-400">
                Highest {xAxisLabel.toLowerCase()} × highest{" "}
                {yAxisLabel.toLowerCase()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
