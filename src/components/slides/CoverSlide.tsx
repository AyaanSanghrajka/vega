import type { CoverSlideData } from "@/lib/types";

interface CoverSlideProps {
  data: CoverSlideData;
}

export function CoverSlide({ data }: CoverSlideProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#111111] px-16 py-12">
      {/* Radial gradient background */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 50%, transparent 100%)",
        }}
      />

      {/* Top corner subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main content */}
      <div className="relative flex flex-col items-center text-center">
        {/* Company name */}
        <h1
          className="font-bold text-white"
          style={{ fontSize: "clamp(48px, 7vw, 80px)", lineHeight: 1.1 }}
        >
          {data.companyName}
        </h1>

        {/* Divider */}
        <div className="my-8 h-[2px] w-24 rounded-full bg-white/30" />

        {/* One-liner */}
        <p
          className="max-w-2xl text-gray-300"
          style={{ fontSize: "clamp(16px, 2vw, 26px)", lineHeight: 1.5 }}
        >
          {data.oneLiner}
        </p>
      </div>

      {/* Bottom row */}
      <div className="absolute bottom-8 left-10 right-10 flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-gray-400">{data.founderName}</p>
          <p className="mt-0.5 text-xs text-gray-600">Confidential</p>
        </div>
        <p className="text-sm text-gray-600">{data.year}</p>
      </div>
    </div>
  );
}
