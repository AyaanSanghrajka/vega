// ─── Input ────────────────────────────────────────────────────────────────────

export type Industry =
  | "Fintech"
  | "EdTech"
  | "HealthTech"
  | "SaaS"
  | "Marketplace"
  | "Consumer"
  | "DeepTech"
  | "Climate"
  | "Defense"
  | "Other";

export type Stage =
  | "Idea stage"
  | "Pre-revenue"
  | "Early traction ($0-10K MRR)"
  | "Growing ($10K+ MRR)";

export type FundraisingTarget =
  | "$250K Pre-Seed"
  | "$500K Pre-Seed"
  | "$1M Seed"
  | "$2M Seed"
  | "$5M+ Series A";

export interface StartupInput {
  description: string;
  industry: Industry;
  stage: Stage;
  fundraisingTarget: FundraisingTarget;
  competitors?: string;
  founderName: string;
}

// ─── Research ─────────────────────────────────────────────────────────────────

export interface ResearchResult {
  query: string;
  url: string;
  title: string;
  snippet: string;
  publishedDate?: string;
}

// ─── Market Size ──────────────────────────────────────────────────────────────

export interface MarketSizeData {
  tam: {
    value: string;       // e.g. "$142B"
    description: string; // e.g. "Global pet food market"
    methodology: string; // how you got there
  };
  sam: {
    value: string;
    description: string;
    methodology: string;
  };
  som: {
    value: string;
    description: string;
    methodology: string;
  };
  sources: Array<{
    title: string;
    url: string;
    year: string;
  }>;
}

// ─── Financial Model ──────────────────────────────────────────────────────────

export interface YearFinancials {
  year: number;
  arr: number;          // Annual Recurring Revenue in USD
  revenue: number;      // Total revenue
  customers: number;
  mrr: number;
}

export interface FinancialProjection {
  year1: YearFinancials;
  year2: YearFinancials;
  year3: YearFinancials;
  assumptions: {
    startingMRR: number;
    monthlyGrowthRateY1: number; // percentage, e.g. 15
    monthlyGrowthRateY2: number;
    monthlyGrowthRateY3: number;
    churnRate: number;           // monthly churn %, e.g. 3
    acv: number;                 // Average Contract Value in USD
  };
}

// ─── Competitors ──────────────────────────────────────────────────────────────

export interface CompetitorData {
  name: string;
  xScore: number;    // 0-100, position on x-axis
  yScore: number;    // 0-100, position on y-axis
  description: string;
}

export interface CompetitionData {
  xAxisLabel: string;
  yAxisLabel: string;
  competitors: CompetitorData[];
  ourPosition: {
    xScore: number;
    yScore: number;
  };
}

// ─── Individual Slide Data ─────────────────────────────────────────────────────

export interface CoverSlideData {
  type: "cover";
  companyName: string;
  oneLiner: string;
  founderName: string;
  year: number;
}

export interface ProblemSlideData {
  type: "problem";
  insightStat: string;        // e.g. "$47B lost annually"
  insightStatSource: string;  // citation URL
  insightStatContext: string; // 1-sentence explanation
  bullets: Array<{
    text: string;
  }>;
}

export interface SolutionSlideData {
  type: "solution";
  heroStatement: string;
  features: Array<{
    icon: string;       // lucide icon name
    name: string;
    description: string;
  }>;
}

export interface WhyNowSlideData {
  type: "whynow";
  shifts: Array<{
    type: "Market Shift" | "Technology Shift" | "Behavior Shift";
    icon: string;
    explanation: string;
  }>;
}

export interface MarketSizeSlideData {
  type: "marketsize";
  marketData: MarketSizeData;
}

export interface ProductSlideData {
  type: "product";
  steps: Array<{
    number: number;
    name: string;
    description: string;
    icon: string;
  }>;
}

export interface BusinessModelSlideData {
  type: "businessmodel";
  tiers: Array<{
    name: string;
    price: string;        // e.g. "Free" / "$49/mo" / "Custom"
    highlighted: boolean;
    features: string[];
  }>;
  unitEconomics: {
    acv: string;
    ltv: string;
    cac: string;
    ltvCacRatio: string;
  };
}

export interface TractionSlideData {
  type: "traction";
  isIdeaStage: boolean;
  metrics?: Array<{
    value: string;
    label: string;
  }>;
  validationSignals?: string[];
  milestones: Array<{
    date: string;
    event: string;
  }>;
}

export interface CompetitionSlideData {
  type: "competition";
  competitionData: CompetitionData;
}

export interface GoToMarketSlideData {
  type: "gotomarket";
  phases: Array<{
    number: number;
    timeframe: string;
    targetCustomer: string;
    primaryChannel: string;
    goalMetric: string;
  }>;
}

export interface FinancialsSlideData {
  type: "financials";
  projections: FinancialProjection;
}

export interface AskSlideData {
  type: "ask";
  raiseAmount: string;
  roundLabel: string;
  uses: string[];
  milestones18Month: string[];
  pathToSeriesA: string;
  founderName: string;
  founderTitle: string;
}

export type SlideData =
  | CoverSlideData
  | ProblemSlideData
  | SolutionSlideData
  | WhyNowSlideData
  | MarketSizeSlideData
  | ProductSlideData
  | BusinessModelSlideData
  | TractionSlideData
  | CompetitionSlideData
  | GoToMarketSlideData
  | FinancialsSlideData
  | AskSlideData;

// ─── Deck ─────────────────────────────────────────────────────────────────────

export interface DeckData {
  id: string;
  createdAt: string;
  input: StartupInput;
  slides: [
    CoverSlideData,
    ProblemSlideData,
    SolutionSlideData,
    WhyNowSlideData,
    MarketSizeSlideData,
    ProductSlideData,
    BusinessModelSlideData,
    TractionSlideData,
    CompetitionSlideData,
    GoToMarketSlideData,
    FinancialsSlideData,
    AskSlideData,
  ];
}

// ─── Generation State ─────────────────────────────────────────────────────────

export enum GenerationStatus {
  IDLE = "idle",
  RESEARCHING = "researching",
  GENERATING = "generating",
  SUCCESS = "success",
  ERROR = "error",
}

export interface GenerationState {
  status: GenerationStatus;
  deck: DeckData | null;
  error: string | null;
  progressMessage: string;
}

// ─── API Responses ────────────────────────────────────────────────────────────

export interface ApiError {
  error: string;
  code: string;
  statusCode: number;
}
