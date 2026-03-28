import type { ProblemSlideData } from "@/lib/types";
import { AlertCircle } from "lucide-react";

interface ProblemSlideProps {
  data: ProblemSlideData;
}

export function ProblemSlide({ data }: ProblemSlideProps) {
  return (
    <div className="flex h-full w-full flex-col bg-[#111111] px-14 py-10">
      {/* Title */}
      <h2 className="mb-8 text-3xl font-bold text-white">The Problem</h2>

      <div className="flex flex-1 gap-10">
        {/* Left: stat + bullets */}
        <div className="flex flex-1 flex-col justify-center gap-8">
          {/* Big insight stat */}
          <div className="rounded-2xl bg-white/[0.05] border border-white/10 px-8 py-6">
            <p
              className="font-bold text-white"
              style={{ fontSize: "clamp(28px, 4vw, 52px)", lineHeight: 1.1 }}
            >
              {data.insightStat}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              {data.insightStatContext}
            </p>
            {data.insightStatSource && (
              <a
                href={data.insightStatSource}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block truncate text-xs text-gray-600 underline-offset-2 hover:text-gray-400 hover:underline"
              >
                Source ↗
              </a>
            )}
          </div>

          {/* Bullets */}
          <ul className="space-y-4">
            {data.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <div className="h-2 w-2 rounded-full bg-white/70" />
                </div>
                <span className="text-base leading-relaxed text-gray-200">
                  {bullet.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: icon illustration */}
        <div className="flex w-56 flex-col items-center justify-center">
          <div className="flex h-40 w-40 items-center justify-center rounded-3xl bg-red-500/5 border border-red-500/10">
            <AlertCircle className="h-20 w-20 text-red-400/50" />
          </div>
          <p className="mt-4 text-center text-xs text-gray-600 uppercase tracking-widest">
            The pain point
          </p>
        </div>
      </div>
    </div>
  );
}
