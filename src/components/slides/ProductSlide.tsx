import type { ProductSlideData } from "@/lib/types";
import { LogIn, Cpu, CheckCircle, ArrowRight } from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LogIn,
  Cpu,
  CheckCircle,
};

function getIcon(name: string) {
  return ICON_MAP[name] ?? CheckCircle;
}

interface ProductSlideProps {
  data: ProductSlideData;
}

export function ProductSlide({ data }: ProductSlideProps) {
  return (
    <div className="flex h-full w-full flex-col bg-[#111111] px-14 py-10">
      {/* Title */}
      <h2 className="mb-4 text-3xl font-bold text-white">How It Works</h2>
      <p className="mb-10 text-sm text-gray-500">Simple. Powerful. Three steps.</p>

      {/* Steps with arrows */}
      <div className="flex flex-1 items-center gap-0">
        {data.steps.map((step, i) => {
          const Icon = getIcon(step.icon);
          return (
            <div key={i} className="flex flex-1 items-center">
              {/* Step card */}
              <div className="flex flex-1 flex-col items-center gap-4 px-4 text-center">
                {/* Number circle */}
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.08] border border-white/15">
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-bold text-black">
                    {step.number}
                  </span>
                  <Icon className="h-7 w-7 text-white/70" />
                </div>

                {/* Step name */}
                <h3 className="font-semibold text-white text-base">
                  {step.name}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed text-gray-400 max-w-[180px]">
                  {step.description}
                </p>
              </div>

              {/* Arrow connector (not after last) */}
              {i < data.steps.length - 1 && (
                <ArrowRight className="h-6 w-6 flex-shrink-0 text-white/20" />
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom tagline */}
      <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3 text-center">
        <p className="text-sm text-white/70 font-medium">
          Built for speed — from setup to first result in minutes
        </p>
      </div>
    </div>
  );
}
