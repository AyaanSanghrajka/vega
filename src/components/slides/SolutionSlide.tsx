import type { SolutionSlideData } from "@/lib/types";
import { Zap, Shield, TrendingUp, Star, Globe, Lock, Cpu, Users, BarChart2 } from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  Shield,
  TrendingUp,
  Star,
  Globe,
  Lock,
  Cpu,
  Users,
  BarChart2,
};

function getIcon(name: string) {
  return ICON_MAP[name] ?? Zap;
}

interface SolutionSlideProps {
  data: SolutionSlideData;
}

export function SolutionSlide({ data }: SolutionSlideProps) {
  return (
    <div className="flex h-full w-full flex-col bg-[#111111] px-14 py-10">
      {/* Title */}
      <h2 className="mb-6 text-3xl font-bold text-white">Our Solution</h2>

      <div className="flex flex-1 flex-col gap-8">
        {/* Hero statement */}
        <div className="rounded-2xl border border-white/8 bg-white/[0.04] px-8 py-5">
          <p
            className="font-medium italic text-white/90 leading-relaxed"
            style={{ fontSize: "clamp(16px, 1.8vw, 24px)" }}
          >
            &ldquo;{data.heroStatement}&rdquo;
          </p>
        </div>

        {/* Features row */}
        <div className="grid flex-1 grid-cols-3 gap-5">
          {data.features.map((feature, i) => {
            const Icon = getIcon(feature.icon);
            return (
              <div
                key={i}
                className="flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition-all hover:border-white/15"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.08]">
                  <Icon className="h-5 w-5 text-white/70" />
                </div>
                <h3 className="font-semibold text-white">{feature.name}</h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Product screenshot placeholder */}
        <div className="flex h-24 items-center justify-center rounded-xl border border-dashed border-white/10">
          <p className="text-sm text-gray-600">Product Screenshot</p>
        </div>
      </div>
    </div>
  );
}
