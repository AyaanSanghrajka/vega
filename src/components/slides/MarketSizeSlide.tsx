import type { MarketSizeSlideData } from "@/lib/types";
import { ExternalLink } from "lucide-react";

interface MarketSizeSlideProps {
  data: MarketSizeSlideData;
}

export function MarketSizeSlide({ data }: MarketSizeSlideProps) {
  const { marketData } = data;

  return (
    <div className="flex h-full w-full flex-col bg-[#111111] px-14 py-10">
      {/* Title */}
      <h2 className="mb-6 text-3xl font-bold text-white">Market Opportunity</h2>

      <div className="flex flex-1 gap-10">
        {/* Left: Concentric circles SVG */}
        <div className="flex w-72 flex-col items-center justify-center">
          <svg viewBox="0 0 280 280" className="w-full max-w-[240px]">
            {/* TAM — outer */}
            <circle
              cx="140"
              cy="140"
              r="130"
              fill="rgba(99,102,241,0.06)"
              stroke="rgba(99,102,241,0.3)"
              strokeWidth="1.5"
            />
            {/* SAM — middle */}
            <circle
              cx="140"
              cy="140"
              r="90"
              fill="rgba(99,102,241,0.10)"
              stroke="rgba(99,102,241,0.5)"
              strokeWidth="1.5"
            />
            {/* SOM — inner */}
            <circle
              cx="140"
              cy="140"
              r="52"
              fill="rgba(99,102,241,0.20)"
              stroke="#6366f1"
              strokeWidth="2"
            />

            {/* Labels */}
            <text
              x="140"
              y="38"
              textAnchor="middle"
              fill="rgba(156,163,175,0.8)"
              fontSize="11"
              fontFamily="Inter, sans-serif"
            >
              TAM
            </text>
            <text
              x="140"
              y="68"
              textAnchor="middle"
              fill="rgba(156,163,175,0.8)"
              fontSize="10"
              fontFamily="Inter, sans-serif"
            >
              {marketData.tam.value}
            </text>

            <text
              x="140"
              y="96"
              textAnchor="middle"
              fill="rgba(209,213,219,0.9)"
              fontSize="11"
              fontFamily="Inter, sans-serif"
            >
              SAM
            </text>
            <text
              x="140"
              y="113"
              textAnchor="middle"
              fill="rgba(209,213,219,0.9)"
              fontSize="10"
              fontFamily="Inter, sans-serif"
            >
              {marketData.sam.value}
            </text>

            <text
              x="140"
              y="136"
              textAnchor="middle"
              fill="white"
              fontSize="12"
              fontWeight="700"
              fontFamily="Inter, sans-serif"
            >
              SOM
            </text>
            <text
              x="140"
              y="155"
              textAnchor="middle"
              fill="white"
              fontSize="11"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {marketData.som.value}
            </text>
          </svg>
        </div>

        {/* Right: Breakdown columns */}
        <div className="flex flex-1 flex-col justify-center gap-4">
          {[
            {
              label: "TAM",
              fullLabel: "Total Addressable Market",
              value: marketData.tam.value,
              desc: marketData.tam.description,
              method: marketData.tam.methodology,
              color: "rgba(99,102,241,0.3)",
            },
            {
              label: "SAM",
              fullLabel: "Serviceable Addressable Market",
              value: marketData.sam.value,
              desc: marketData.sam.description,
              method: marketData.sam.methodology,
              color: "rgba(99,102,241,0.5)",
            },
            {
              label: "SOM",
              fullLabel: "Serviceable Obtainable Market",
              value: marketData.som.value,
              desc: marketData.som.description,
              method: marketData.som.methodology,
              color: "#6366f1",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/5 bg-white/[0.03] p-4"
            >
              <div className="flex items-baseline gap-3">
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: item.color }}
                >
                  {item.label}
                </span>
                <span className="text-xs text-gray-600">{item.fullLabel}</span>
                <span className="ml-auto font-bold text-white">
                  {item.value}
                </span>
              </div>
              <p className="mt-1 text-xs text-gray-400">{item.desc}</p>
              <p className="mt-1 text-xs text-gray-600 italic">{item.method}</p>
            </div>
          ))}

          {/* Sources */}
          <div className="mt-2">
            <p className="mb-1 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Sources
            </p>
            <div className="flex flex-wrap gap-2">
              {marketData.sources.map((source, i) => (
                <a
                  key={i}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1 text-xs text-gray-400 hover:text-white transition-colors"
                >
                  {source.title} ({source.year})
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
