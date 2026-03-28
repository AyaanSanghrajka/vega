"use client";

import type { StartupInput } from "@/lib/types";

interface DeckPreviewPanelProps {
  input: Partial<StartupInput>;
}

export function DeckPreviewPanel({ input }: DeckPreviewPanelProps) {
  const companyName = input.founderName
    ? input.founderName.split(" ")[0]
    : "Your Company";

  const industry = input.industry ?? "SaaS";
  const target = input.fundraisingTarget ?? "$1M Seed";
  const hasDescription = Boolean(input.description && input.description.length > 10);

  return (
    <div className="flex flex-col gap-5 h-full">
      {/* Label */}
      <p
        className="text-[11px] font-medium uppercase tracking-[0.08em]"
        style={{ color: "#555555" }}
      >
        Deck preview
      </p>

      {/* Cover slide preview */}
      <div
        className="relative overflow-hidden rounded-xl flex-shrink-0"
        style={{
          aspectRatio: "16/9",
          background: "#0F0F0F",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
          <p
            className="font-semibold text-white transition-all duration-300"
            style={{ fontSize: "clamp(18px, 3vw, 28px)", letterSpacing: "-0.02em" }}
          >
            {companyName}
          </p>
          <div
            className="my-3 h-px w-12 transition-all duration-500"
            style={{ background: "rgba(255,255,255,0.3)" }}
          />
          {hasDescription ? (
            <p
              className="text-[11px] leading-relaxed transition-all duration-300"
              style={{ color: "#888888", maxWidth: 260 }}
            >
              {input.description!.slice(0, 80)}
              {input.description!.length > 80 ? "..." : ""}
            </p>
          ) : (
            <p className="text-[11px]" style={{ color: "#444444" }}>
              Your one-liner will appear here
            </p>
          )}
        </div>
        <div
          className="absolute bottom-3 right-4 text-[9px]"
          style={{ color: "#333333" }}
        >
          1 / 12
        </div>
      </div>

      {/* Slide list preview */}
      <div
        className="flex-1 overflow-hidden rounded-xl p-5 flex flex-col gap-1"
        style={{
          background: "#0F0F0F",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <p
          className="text-[11px] font-medium uppercase tracking-[0.08em] mb-3"
          style={{ color: "#555555" }}
        >
          12 Slides
        </p>

        {[
          ["01", "Cover", companyName],
          ["02", "Problem", industry + " pain point"],
          ["03", "Solution", "Your approach"],
          ["04", "Why Now", "Market timing"],
          ["05", "Market Size", "TAM · SAM · SOM"],
          ["06", "Product", "How it works"],
          ["07", "Business Model", "Pricing + unit economics"],
          ["08", "Traction", "Validation signals"],
          ["09", "Competition", "2×2 landscape"],
          ["10", "Go-To-Market", "3-phase plan"],
          ["11", "Financials", "3-year projection"],
          ["12", "The Ask", target],
        ].map(([num, title, sub]) => (
          <div
            key={num}
            className="flex items-center gap-3 rounded-lg px-3 py-1.5"
            style={{ background: "rgba(255,255,255,0.02)" }}
          >
            <span
              className="text-[10px] font-medium w-5 flex-shrink-0"
              style={{ color: "#444444" }}
            >
              {num}
            </span>
            <span className="text-[12px] font-medium text-white flex-shrink-0">
              {title}
            </span>
            <span
              className="text-[11px] truncate ml-auto"
              style={{ color: "#555555" }}
            >
              {sub}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
