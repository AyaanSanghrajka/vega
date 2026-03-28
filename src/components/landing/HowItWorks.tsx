import Link from "next/link";

const steps = [
  {
    n: "01",
    title: "Describe your startup",
    desc: "Fill in 5 fields about your idea, stage, and fundraising target.",
  },
  {
    n: "02",
    title: "Vega researches and writes",
    desc: "We search the web for real market data and write every slide.",
  },
  {
    n: "03",
    title: "Download and pitch",
    desc: "Export as PDF or PPTX. Share a link directly with investors.",
  },
];

export function HowItWorks() {
  return (
    <section
      className="py-24"
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="mx-auto max-w-7xl px-6">
        <h2
          className="mb-16 font-semibold text-white"
          style={{ fontSize: 48, letterSpacing: "-0.025em" }}
        >
          How it works.
        </h2>

        {/* Timeline */}
        <div className="relative grid grid-cols-3 gap-12">
          {/* Connecting line */}
          <div
            className="absolute hidden md:block"
            style={{
              top: 16,
              left: "calc(16.66% + 16px)",
              right: "calc(16.66% + 16px)",
              height: 1,
              background: "rgba(255,255,255,0.08)",
            }}
            aria-hidden="true"
          />

          {steps.map((step) => (
            <div key={step.n} className="relative z-10 flex flex-col gap-5">
              {/* Circle */}
              <div
                className="flex h-8 w-8 items-center justify-center rounded-full"
                style={{
                  background: "#000",
                  border: "1px solid rgba(255,255,255,0.25)",
                }}
              >
                <span className="text-[10px] font-semibold text-white">{step.n}</span>
              </div>

              <div>
                <h3 className="text-[18px] font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "#888888" }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/generate"
            className="text-[15px] transition-colors duration-150 hover:text-white"
            style={{ color: "#888888" }}
          >
            → Try it now
          </Link>
        </div>
      </div>
    </section>
  );
}
