import Link from "next/link";

function DeckMockup() {
  return (
    <div
      className="animate-float w-full overflow-hidden"
      style={{
        background: "#111111",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 16,
        aspectRatio: "16/9",
      }}
    >
      <div className="flex h-full flex-col px-8 py-6">
        {/* Slide title */}
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">
          Market Opportunity
        </p>
        <h3
          className="mt-1 font-semibold text-white"
          style={{ fontSize: "clamp(14px, 1.8vw, 20px)" }}
        >
          Market Opportunity
        </h3>

        {/* Circles + data */}
        <div className="flex flex-1 items-center gap-8 mt-2">
          {/* Concentric circles SVG */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 180 180" className="w-32 h-32 sm:w-40 sm:h-40">
              {/* TAM */}
              <circle
                cx="90" cy="90" r="84"
                fill="rgba(255,255,255,0.03)"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
                style={{ transformOrigin: "90px 90px", animation: "circle-appear 0.5s ease 0s both" }}
              />
              {/* SAM */}
              <circle
                cx="90" cy="90" r="58"
                fill="rgba(255,255,255,0.05)"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
                style={{ transformOrigin: "90px 90px", animation: "circle-appear 0.5s ease 0.15s both" }}
              />
              {/* SOM */}
              <circle
                cx="90" cy="90" r="33"
                fill="rgba(255,255,255,0.10)"
                stroke="rgba(255,255,255,0.50)"
                strokeWidth="1.5"
                style={{ transformOrigin: "90px 90px", animation: "circle-appear 0.5s ease 0.3s both" }}
              />
              {/* TAM label */}
              <text x="90" y="18" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="inherit" fontWeight="500">
                TAM $47B
              </text>
              {/* SAM label */}
              <text x="90" y="45" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="inherit" fontWeight="500">
                SAM $8.2B
              </text>
              {/* SOM label */}
              <text x="90" y="87" textAnchor="middle" fill="white" fontSize="8" fontFamily="inherit" fontWeight="700">
                SOM
              </text>
              <text x="90" y="98" textAnchor="middle" fill="white" fontSize="8" fontFamily="inherit" fontWeight="700">
                $820M
              </text>
            </svg>
          </div>

          {/* Right: data rows */}
          <div className="flex flex-1 flex-col gap-1.5">
            {[
              { label: "TAM", val: "$47B",   desc: "Global market",      op: 0.35 },
              { label: "SAM", val: "$8.2B",  desc: "Addressable segment", op: 0.60 },
              { label: "SOM", val: "$820M",  desc: "3-year target",       op: 1.00 },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-lg px-3 py-2"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  opacity: row.op,
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-white/60 w-7">{row.label}</span>
                  <span className="text-[10px] text-white/30">{row.desc}</span>
                </div>
                <span className="text-[11px] font-semibold text-white">{row.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Citations */}
        <div className="mt-3 space-y-0.5">
          <p className="text-[9px] text-white/20">Source: Grand View Research, 2024</p>
          <p className="text-[9px] text-white/20">Source: IBISWorld Industry Report</p>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      className="flex min-h-screen items-center"
      style={{ paddingTop: 80 }}
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-16">
        <div
          className="grid items-center gap-16"
          style={{ gridTemplateColumns: "55% 45%" }}
        >
          {/* LEFT */}
          <div>
            <h1
              className="animate-fade-up font-semibold text-white"
              style={{
                fontSize: "clamp(44px, 5.5vw, 72px)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                maxWidth: 640,
              }}
            >
              The pitch deck that thinks for itself.
            </h1>

            <p
              className="animate-fade-up-1 mt-6 text-[20px] leading-relaxed"
              style={{ color: "#888888", maxWidth: 480 }}
            >
              Vega researches your market, writes your narrative, and builds
              your financial model. Investor-ready in 60 seconds.
            </p>

            <div className="animate-fade-up-2 mt-10 flex items-center gap-5">
              <Link
                href="/generate"
                className="flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-medium text-black transition-all duration-150 hover:bg-white/90 active:scale-[0.98]"
              >
                Get started free →
              </Link>
              <Link
                href="#"
                className="text-[15px] transition-colors duration-150 hover:text-white"
                style={{ color: "#888888" }}
              >
                See an example ↗
              </Link>
            </div>

            <div
              className="animate-fade-up-3 mt-8 flex items-center gap-2 text-[13px]"
              style={{ color: "#555555" }}
            >
              <span>12 slides</span>
              <span>·</span>
              <span>Live market research</span>
              <span>·</span>
              <span>Sequoia framework</span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="animate-fade-up-2 w-full">
            <DeckMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
