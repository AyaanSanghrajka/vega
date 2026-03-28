"use client";

import { useEffect, useState } from "react";

const CARD_STYLE: React.CSSProperties = {
  background: "#0F0F0F",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 20,
  padding: 32,
  transition: "border-color 150ms ease",
};

function useCardHover() {
  const [hovered, setHovered] = useState(false);
  return {
    hovered,
    handlers: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
    },
    style: (base: React.CSSProperties): React.CSSProperties => ({
      ...base,
      borderColor: hovered ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.08)",
    }),
  };
}

function AnimatedCircles() {
  return (
    <div className="flex items-center justify-center mt-6">
      <svg viewBox="0 0 160 160" className="w-32 h-32">
        {[70, 50, 30].map((r, i) => (
          <circle
            key={r}
            cx="80" cy="80" r={r}
            fill="none"
            stroke={`rgba(255,255,255,${0.10 + i * 0.10})`}
            strokeWidth={i === 2 ? 1.5 : 1}
            style={{
              transformOrigin: "80px 80px",
              animation: `circle-appear 0.6s ease ${i * 0.25}s both`,
            }}
          />
        ))}
        <text x="80" y="76" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="10" fontWeight="700" fontFamily="inherit">SOM</text>
        <text x="80" y="89" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="10" fontWeight="700" fontFamily="inherit">$820M</text>
      </svg>
    </div>
  );
}

function MarketCard() {
  const card = useCardHover();
  return (
    <div className="col-span-2 flex flex-col" style={card.style(CARD_STYLE)} {...card.handlers}>
      <h3 className="text-[20px] font-medium text-white">Live Market Research</h3>
      <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "#888888" }}>
        Every market size number comes with a real source citation. No hallucinated TAMs.
      </p>
      <AnimatedCircles />
    </div>
  );
}

const SLIDES = [
  "Cover", "Problem", "Solution", "Why Now",
  "Market Size", "Product", "Business Model", "Traction",
  "Competition", "Go-To-Market", "Financials", "The Ask",
];

function SequoiaCard() {
  const card = useCardHover();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((n) => (n + 1) % SLIDES.length), 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="row-span-2 flex flex-col" style={card.style(CARD_STYLE)} {...card.handlers}>
      <h3 className="text-[20px] font-medium text-white">Sequoia Framework</h3>
      <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "#888888" }}>
        The exact narrative structure top VCs expect.
      </p>
      <ol className="mt-6 flex flex-1 flex-col gap-1">
        {SLIDES.map((slide, i) => (
          <li
            key={slide}
            className="flex items-center gap-2.5 rounded-md px-2.5 py-1.5 transition-colors duration-300"
            style={{
              background: i === active ? "rgba(255,255,255,0.06)" : "transparent",
            }}
          >
            <span
              className="text-[10px] font-mono w-4 text-right shrink-0"
              style={{ color: i === active ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              className="text-[12px] font-mono transition-colors duration-300"
              style={{ color: i === active ? "#ffffff" : "rgba(255,255,255,0.35)" }}
            >
              {slide}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function FinancialCard() {
  const card = useCardHover();
  const bars = [
    { label: "Y1", h: "30%",  val: "$180K" },
    { label: "Y2", h: "60%",  val: "$540K" },
    { label: "Y3", h: "100%", val: "$1.35M" },
  ];
  return (
    <div className="flex flex-col" style={card.style(CARD_STYLE)} {...card.handlers}>
      <h3 className="text-[20px] font-medium text-white">Financial Model</h3>
      <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "#888888" }}>
        3-year revenue projections with assumptions, built automatically.
      </p>
      <div className="mt-6 flex items-end gap-3 h-20">
        {bars.map((bar) => (
          <div key={bar.label} className="flex flex-1 flex-col items-center gap-1">
            <span className="text-[10px] font-semibold text-white/70">{bar.val}</span>
            <div
              className="w-full rounded-t-sm"
              style={{ height: bar.h, background: "rgba(255,255,255,0.18)", minHeight: 6 }}
            />
            <span className="text-[10px]" style={{ color: "#555" }}>{bar.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExportCard() {
  const card = useCardHover();
  return (
    <div className="flex flex-col" style={card.style(CARD_STYLE)} {...card.handlers}>
      <h3 className="text-[20px] font-medium text-white">Export Anywhere</h3>
      <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "#888888" }}>
        PDF, PowerPoint, or a live shareable link.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {["PDF", "PPTX", "Link"].map((fmt) => (
          <span
            key={fmt}
            className="rounded-full px-3 py-1 text-[12px] font-medium"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.10)",
              color: "rgba(255,255,255,0.60)",
            }}
          >
            {fmt}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2
          className="mb-12 font-semibold text-white"
          style={{ fontSize: 48, letterSpacing: "-0.025em" }}
        >
          Everything your deck needs.
        </h2>

        {/* Bento grid: 3 cols, large card col-span-2, tall card row-span-2 */}
        <div className="grid grid-cols-3 gap-4" style={{ gridAutoRows: "auto" }}>
          <MarketCard />       {/* col 1-2, row 1 */}
          <SequoiaCard />      {/* col 3, rows 1-2 */}
          <FinancialCard />    {/* col 1, row 2 */}
          <ExportCard />       {/* col 2, row 2 */}
        </div>
      </div>
    </section>
  );
}
