import type { SlideData } from "@/lib/types";
import { CoverSlide } from "./CoverSlide";
import { ProblemSlide } from "./ProblemSlide";
import { SolutionSlide } from "./SolutionSlide";
import { WhyNowSlide } from "./WhyNowSlide";
import { MarketSizeSlide } from "./MarketSizeSlide";
import { ProductSlide } from "./ProductSlide";
import { BusinessModelSlide } from "./BusinessModelSlide";
import { TractionSlide } from "./TractionSlide";
import { CompetitionSlide } from "./CompetitionSlide";
import { GoToMarketSlide } from "./GoToMarketSlide";
import { FinancialsSlide } from "./FinancialsSlide";
import { AskSlide } from "./AskSlide";

interface SlideRendererProps {
  slide: SlideData;
}

export function SlideRenderer({ slide }: SlideRendererProps) {
  switch (slide.type) {
    case "cover":
      return <CoverSlide data={slide} />;
    case "problem":
      return <ProblemSlide data={slide} />;
    case "solution":
      return <SolutionSlide data={slide} />;
    case "whynow":
      return <WhyNowSlide data={slide} />;
    case "marketsize":
      return <MarketSizeSlide data={slide} />;
    case "product":
      return <ProductSlide data={slide} />;
    case "businessmodel":
      return <BusinessModelSlide data={slide} />;
    case "traction":
      return <TractionSlide data={slide} />;
    case "competition":
      return <CompetitionSlide data={slide} />;
    case "gotomarket":
      return <GoToMarketSlide data={slide} />;
    case "financials":
      return <FinancialsSlide data={slide} />;
    case "ask":
      return <AskSlide data={slide} />;
    default: {
      // TypeScript exhaustiveness check
      const _: never = slide;
      return null;
    }
  }
}
