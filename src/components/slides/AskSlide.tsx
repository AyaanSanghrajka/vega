import type { AskSlideData } from "@/lib/types";
import { Rocket, Flag, TrendingUp } from "lucide-react";

interface AskSlideProps {
  data: AskSlideData;
}

export function AskSlide({ data }: AskSlideProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center bg-[#111111] px-14 py-10 overflow-hidden">
      {/* Subtle gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(255,255,255,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative w-full flex flex-col items-center">
        {/* Raise amount */}
        <div className="text-center mb-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60 mb-3">
            {data.roundLabel}
          </p>
          <p
            className="font-bold text-white leading-none"
            style={{ fontSize: "clamp(48px, 7vw, 80px)" }}
          >
            {data.raiseAmount}
          </p>
        </div>

        {/* Thin divider */}
        <div className="my-6 h-px w-24 bg-white/10" />

        {/* 3 cards */}
        <div className="grid w-full grid-cols-3 gap-4">
          {/* Use of funds */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-5">
            <div className="mb-4 flex items-center gap-2">
              <Rocket className="h-4 w-4 text-white/60" />
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Use of Funds
              </p>
            </div>
            <ul className="space-y-2">
              {data.uses.map((use, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />
                  {use}
                </li>
              ))}
            </ul>
          </div>

          {/* 18-month milestones */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-5">
            <div className="mb-4 flex items-center gap-2">
              <Flag className="h-4 w-4 text-white/60" />
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                18-Month Milestones
              </p>
            </div>
            <ul className="space-y-2">
              {data.milestones18Month.map((milestone, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />
                  {milestone}
                </li>
              ))}
            </ul>
          </div>

          {/* Path to Series A */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-5">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-white/60" />
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Path to Series A
              </p>
            </div>
            <p className="text-sm leading-relaxed text-gray-300">
              {data.pathToSeriesA}
            </p>
          </div>
        </div>

        {/* Team / founder */}
        <div className="mt-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white">
            {data.founderName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{data.founderName}</p>
            <p className="text-xs text-gray-500">{data.founderTitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
