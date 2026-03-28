import type { TractionSlideData } from "@/lib/types";
import { CheckCircle } from "lucide-react";

interface TractionSlideProps {
  data: TractionSlideData;
}

export function TractionSlide({ data }: TractionSlideProps) {
  return (
    <div className="flex h-full w-full flex-col bg-[#111111] px-14 py-10">
      {/* Title */}
      <h2 className="mb-6 text-3xl font-bold text-white">Traction</h2>

      <div className="flex flex-1 flex-col gap-6">
        {/* Metrics or validation signals */}
        {data.isIdeaStage ? (
          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-6">
            <p className="mb-4 text-sm font-semibold text-gray-400 uppercase tracking-wider">
              Validation Signals
            </p>
            <div className="grid grid-cols-2 gap-3">
              {(data.validationSignals ?? []).map((signal, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />
                  <span className="text-sm leading-relaxed text-gray-200">
                    {signal}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {(data.metrics ?? []).map((metric, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center rounded-2xl border border-white/5 bg-white/[0.03] p-6 text-center"
              >
                <p className="font-bold text-white" style={{ fontSize: "clamp(24px, 3vw, 36px)" }}>
                  {metric.value}
                </p>
                <p className="mt-1 text-sm text-gray-400">{metric.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Timeline */}
        <div className="flex-1">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Milestone Timeline
          </p>
          <div className="relative">
            {/* Line */}
            <div className="absolute left-4 top-4 bottom-4 w-px bg-white/10" />
            <div className="space-y-3">
              {data.milestones.map((milestone, i) => (
                <div key={i} className="flex items-start gap-4 pl-10 relative">
                  {/* Dot */}
                  <div className="absolute left-2.5 top-1.5 h-3 w-3 rounded-full border-2 border-white/40 bg-[#111111]" />
                  <div>
                    <span className="text-xs font-semibold text-white/60">
                      {milestone.date}
                    </span>
                    <p className="text-sm text-gray-300">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
