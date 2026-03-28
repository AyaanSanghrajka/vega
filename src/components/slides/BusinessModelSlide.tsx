import type { BusinessModelSlideData } from "@/lib/types";
import { Check } from "lucide-react";

interface BusinessModelSlideProps {
  data: BusinessModelSlideData;
}

export function BusinessModelSlide({ data }: BusinessModelSlideProps) {
  const { tiers, unitEconomics } = data;

  return (
    <div className="flex h-full w-full flex-col bg-[#111111] px-14 py-10">
      {/* Title */}
      <h2 className="mb-6 text-3xl font-bold text-white">Business Model</h2>

      <div className="flex flex-1 flex-col gap-6">
        {/* Pricing table */}
        <div className="grid grid-cols-3 gap-4 flex-1">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-2xl border p-5 ${
                tier.highlighted
                  ? "border-white/25 bg-white/[0.06]"
                  : "border-white/5 bg-white/[0.03]"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-0.5 text-xs font-semibold text-black">
                  Most Popular
                </div>
              )}

              <div className="mb-4">
                <p className="text-sm font-medium text-gray-400">{tier.name}</p>
                <p
                  className={`mt-1 text-2xl font-bold ${
                    tier.highlighted ? "text-white" : "text-white"
                  }`}
                >
                  {tier.price}
                </p>
              </div>

              <ul className="flex-1 space-y-2">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        tier.highlighted ? "text-white/70" : "text-gray-500"
                      }`}
                    />
                    <span className="text-xs leading-relaxed text-gray-300">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Unit economics */}
        <div className="rounded-xl border border-white/5 bg-white/[0.02] px-6 py-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Unit Economics
          </p>
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "ACV", value: unitEconomics.acv },
              { label: "LTV", value: unitEconomics.ltv },
              { label: "CAC", value: unitEconomics.cac },
              { label: "LTV:CAC", value: unitEconomics.ltvCacRatio },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p className="text-lg font-bold text-white">
                  {item.value}
                </p>
                <p className="text-xs text-gray-500">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
