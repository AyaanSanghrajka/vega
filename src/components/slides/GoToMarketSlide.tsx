import type { GoToMarketSlideData } from "@/lib/types";
import { Target, Users, Megaphone, TrendingUp, ArrowRight } from "lucide-react";

interface GoToMarketSlideProps {
  data: GoToMarketSlideData;
}

const PHASE_ICONS = [Target, Users, TrendingUp];

export function GoToMarketSlide({ data }: GoToMarketSlideProps) {
  return (
    <div className="flex h-full w-full flex-col bg-[#111111] px-14 py-10">
      {/* Title */}
      <h2 className="mb-4 text-3xl font-bold text-white">Go-To-Market</h2>
      <p className="mb-8 text-sm text-gray-500">
        Staged expansion from early adopters to category leadership
      </p>

      {/* Phases */}
      <div className="flex flex-1 items-stretch gap-0">
        {data.phases.map((phase, i) => {
          const Icon = PHASE_ICONS[i] ?? Target;
          return (
            <div key={i} className="flex flex-1 items-stretch">
              {/* Phase card */}
              <div
                className={`flex flex-1 flex-col gap-4 rounded-2xl p-6 border ${
                  i === 0
                    ? "border-white/20 bg-white/[0.06]"
                    : "border-white/5 bg-white/[0.03]"
                }`}
              >
                {/* Phase header */}
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      i === 0
                        ? "bg-white/10"
                        : "bg-white/5"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${i === 0 ? "text-white" : "text-gray-400"}`} />
                  </div>
                  <div>
                    <p className={`text-xs font-semibold uppercase tracking-wider ${i === 0 ? "text-white/80" : "text-gray-500"}`}>
                      Phase {phase.number}
                    </p>
                    <p className="text-xs text-gray-400">{phase.timeframe}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <Users className="h-3 w-3 text-gray-500" />
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Target</p>
                    </div>
                    <p className="text-sm text-gray-200">{phase.targetCustomer}</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <Megaphone className="h-3 w-3 text-gray-500" />
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Channel</p>
                    </div>
                    <p className="text-sm text-gray-200">{phase.primaryChannel}</p>
                  </div>

                  <div className="mt-auto rounded-lg bg-white/5 px-3 py-2">
                    <p className="text-xs text-gray-500 mb-0.5">Goal</p>
                    <p className="text-sm font-semibold text-white">
                      {phase.goalMetric}
                    </p>
                  </div>
                </div>
              </div>

              {/* Arrow between phases */}
              {i < data.phases.length - 1 && (
                <div className="flex items-center px-2">
                  <ArrowRight className="h-5 w-5 text-white/20" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
