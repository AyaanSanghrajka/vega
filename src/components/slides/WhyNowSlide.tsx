import type { WhyNowSlideData } from "@/lib/types";
import { TrendingUp, Cpu, Users } from "lucide-react";

const SHIFT_ICONS = {
  "Market Shift": TrendingUp,
  "Technology Shift": Cpu,
  "Behavior Shift": Users,
};

interface WhyNowSlideProps {
  data: WhyNowSlideData;
}

export function WhyNowSlide({ data }: WhyNowSlideProps) {
  return (
    <div className="flex h-full w-full flex-col bg-[#111111] px-14 py-10">
      {/* Title */}
      <h2 className="mb-4 text-3xl font-bold text-white">Why Now</h2>
      <p className="mb-8 text-sm text-gray-500">
        Three forces converging to make this the right moment
      </p>

      {/* Cards */}
      <div className="flex flex-1 gap-6 items-stretch">
        {data.shifts.map((shift, i) => {
          const Icon = SHIFT_ICONS[shift.type] ?? TrendingUp;
          return (
            <div
              key={i}
              className="flex flex-1 flex-col gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-6 relative overflow-hidden"
            >
              {/* Left border accent */}
              <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl bg-white/30" />

              <div className="flex items-center gap-3 pl-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.08]">
                  <Icon className="h-4 w-4 text-white/70" />
                </div>
                <h3 className="font-semibold text-white text-sm">{shift.type}</h3>
              </div>

              <p className="pl-2 text-sm leading-relaxed text-gray-300">
                {shift.explanation}
              </p>

              {/* Number badge */}
              <div className="absolute top-4 right-4 flex h-7 w-7 items-center justify-center rounded-full bg-white/5">
                <span className="text-xs font-bold text-gray-500">{i + 1}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom message */}
      <p className="mt-6 text-center text-sm text-white/50 font-medium">
        The window is open — but it won&apos;t stay open long.
      </p>
    </div>
  );
}
