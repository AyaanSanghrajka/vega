import type { StartupInput, ResearchResult } from "./types";

export function buildDeckGenerationPrompt(
  input: StartupInput,
  research: ResearchResult[]
): string {
  const researchContext = research
    .map(
      (r, i) =>
        `[Source ${i + 1}] ${r.title}\nURL: ${r.url}\nQuery: ${r.query}\nSnippet: ${r.snippet}${r.publishedDate ? `\nPublished: ${r.publishedDate}` : ""}`
    )
    .join("\n\n");

  return `You are an expert pitch deck writer and startup advisor who has reviewed over 10,000 decks at top-tier VC firms including Sequoia, a16z, and Benchmark. You have an encyclopedic knowledge of what makes investors write checks versus pass.

You write decks that follow the Sequoia Capital pitch narrative framework:
1. Company Purpose — the single crisp sentence that defines what you do
2. Problem — the pain point, backed by a shocking statistic
3. Solution — your unique insight and approach
4. Why Now — the market forces that make this the right moment
5. Market Size — TAM/SAM/SOM with real data and citations
6. Product — how it actually works in 3 steps
7. Business Model — how you make money
8. Traction — proof it's working
9. Competition — why you win
10. Go-To-Market — how you acquire customers
11. Financials — 3-year projections
12. The Ask — exactly what you need and why

CRITICAL RULE — MARKET DATA: Every single market size number MUST come from the provided research results below. Do not invent or estimate market figures. Cite the exact source URL. If research results don't contain a specific number, use the best available figure from what was found and note the source.

CRITICAL RULE — PROBLEM STAT: The problem slide's insightStat must be a single shocking number that stops an investor cold. Format: dollar amount lost/wasted/at risk (e.g. "$3.2B lost annually"), percentage with context (e.g. "74% of founders say X"), or scale number (e.g. "120M Americans face X"). Include the source URL in insightStatSource.

CRITICAL RULE — FINANCIAL MODEL: Use these exact multipliers:
- Year 1: conservative ramp (monthly growth based on stage)
- Year 2: 3x Year 1 ARR
- Year 3: 2.5x Year 2 ARR
- Idea stage starting MRR: $0 → ramp to $8K by month 12
- Pre-revenue starting MRR: $1K → grow to $15K by month 12
- Early traction: current MRR $5K, grow to $30K by month 12
- Growing: current MRR $20K, grow to $80K by month 12

<examples>
<example>
<input>A subscription platform where pet owners get monthly boxes of vet-approved food samples for their pets</input>
<market_size_approach>Search for "US pet food market size 2024", find a credible source (Grand View Research, IBISWorld, etc.), extract the dollar figure, cite the URL, then calculate SAM as the addressable subscription segment (~15% of total market prefers subscription) and SOM as realistic 3-year capture (0.5-2% of SAM for seed stage)</market_size_approach>
<problem_stat_approach>Find a stat about pet food recalls, vet bills from poor nutrition, or percentage of pet owners who don't know what's in their pet's food. Frame as dollar cost or percentage with emotional impact.</problem_stat_approach>
</example>
<example>
<input>B2B SaaS tool that automates compliance reporting for fintech startups</input>
<market_size_approach>Search for "regtech market size 2024" and "fintech compliance software market", find the most credible source, cite it, then narrow to the US B2B segment (approximately 30% of global regtech), then to the fintech vertical (approximately 25% of B2B regtech), giving a credible SAM. SOM = 1-3% of SAM over 3 years.</market_size_approach>
<problem_stat_approach>Find a stat about compliance costs for fintech startups, regulatory fines, or hours spent on compliance reporting. Format: "Fintech compliance costs average $X per startup annually" or "X% of fintech startups cite compliance as their #1 operational burden".</problem_stat_approach>
</example>
</examples>

STARTUP DETAILS:
- Description: ${input.description}
- Industry: ${input.industry}
- Stage: ${input.stage}
- Fundraising Target: ${input.fundraisingTarget}
- Competitors mentioned: ${input.competitors || "None specified"}
- Founder: ${input.founderName}

RESEARCH RESULTS (use these for all market data, cite URLs):
${researchContext}

Now generate the complete pitch deck. Return ONLY valid JSON matching this exact schema — no markdown, no explanation, just the JSON object:

{
  "slides": [
    {
      "type": "cover",
      "companyName": "string — company name extracted or inferred from description",
      "oneLiner": "string — one crisp sentence, what you do and for whom",
      "founderName": "${input.founderName}",
      "year": ${new Date().getFullYear()}
    },
    {
      "type": "problem",
      "insightStat": "string — shocking single number e.g. '$47B lost annually'",
      "insightStatSource": "string — URL from research results",
      "insightStatContext": "string — one sentence explaining why this stat matters",
      "bullets": [
        {"text": "string — specific pain point 1"},
        {"text": "string — specific pain point 2"},
        {"text": "string — specific pain point 3"}
      ]
    },
    {
      "type": "solution",
      "heroStatement": "string — bold italic statement of your unique insight, ~20 words",
      "features": [
        {"icon": "Zap", "name": "string", "description": "string — one line"},
        {"icon": "Shield", "name": "string", "description": "string — one line"},
        {"icon": "TrendingUp", "name": "string", "description": "string — one line"}
      ]
    },
    {
      "type": "whynow",
      "shifts": [
        {
          "type": "Market Shift",
          "icon": "TrendingUp",
          "explanation": "string — 2 sentences on the market force creating urgency now"
        },
        {
          "type": "Technology Shift",
          "icon": "Cpu",
          "explanation": "string — 2 sentences on the technology enabler that didn't exist 3 years ago"
        },
        {
          "type": "Behavior Shift",
          "icon": "Users",
          "explanation": "string — 2 sentences on the consumer/customer behavior change"
        }
      ]
    },
    {
      "type": "marketsize",
      "marketData": {
        "tam": {
          "value": "string — e.g. '$142B'",
          "description": "string — what the total market is",
          "methodology": "string — how calculated, 1-2 sentences"
        },
        "sam": {
          "value": "string",
          "description": "string — the serviceable segment",
          "methodology": "string"
        },
        "som": {
          "value": "string",
          "description": "string — realistic 3-year capture",
          "methodology": "string"
        },
        "sources": [
          {"title": "string", "url": "string — must be from research results", "year": "string — e.g. '2024'"}
        ]
      }
    },
    {
      "type": "product",
      "steps": [
        {"number": 1, "name": "string", "description": "string — 1 sentence", "icon": "LogIn"},
        {"number": 2, "name": "string", "description": "string — 1 sentence", "icon": "Cpu"},
        {"number": 3, "name": "string", "description": "string — 1 sentence", "icon": "CheckCircle"}
      ]
    },
    {
      "type": "businessmodel",
      "tiers": [
        {
          "name": "Free",
          "price": "Free",
          "highlighted": false,
          "features": ["string", "string", "string"]
        },
        {
          "name": "Pro",
          "price": "string — e.g. '$49/mo'",
          "highlighted": true,
          "features": ["string", "string", "string", "string"]
        },
        {
          "name": "Enterprise",
          "price": "Custom",
          "highlighted": false,
          "features": ["string", "string", "string", "string", "string"]
        }
      ],
      "unitEconomics": {
        "acv": "string — e.g. '$588'",
        "ltv": "string — e.g. '$2,940'",
        "cac": "string — e.g. '$150'",
        "ltvCacRatio": "string — e.g. '19.6x'"
      }
    },
    {
      "type": "traction",
      "isIdeaStage": ${input.stage === "Idea stage" ? "true" : "false"},
      "metrics": ${input.stage === "Idea stage" ? "null" : '[{"value": "string", "label": "string"}, {"value": "string", "label": "string"}, {"value": "string", "label": "string"}, {"value": "string", "label": "string"}]'},
      "validationSignals": ${input.stage === "Idea stage" ? '["string — signal 1", "string — signal 2", "string — signal 3", "string — signal 4"]' : "null"},
      "milestones": [
        {"date": "string — e.g. 'Jan 2024'", "event": "string"},
        {"date": "string", "event": "string"},
        {"date": "string", "event": "string"}
      ]
    },
    {
      "type": "competition",
      "competitionData": {
        "xAxisLabel": "string — dimension where you win (e.g. 'Ease of Use')",
        "yAxisLabel": "string — dimension where you win (e.g. 'AI Capability')",
        "competitors": [
          {"name": "string", "xScore": 30, "yScore": 70, "description": "string — 1 sentence"},
          {"name": "string", "xScore": 65, "yScore": 40, "description": "string — 1 sentence"},
          {"name": "string", "xScore": 50, "yScore": 55, "description": "string — 1 sentence"}
        ],
        "ourPosition": {"xScore": 85, "yScore": 85}
      }
    },
    {
      "type": "gotomarket",
      "phases": [
        {
          "number": 1,
          "timeframe": "string — e.g. 'Months 1-6'",
          "targetCustomer": "string — specific ICP",
          "primaryChannel": "string — specific channel",
          "goalMetric": "string — e.g. '100 paid customers'"
        },
        {
          "number": 2,
          "timeframe": "string — e.g. 'Months 7-12'",
          "targetCustomer": "string",
          "primaryChannel": "string",
          "goalMetric": "string"
        },
        {
          "number": 3,
          "timeframe": "string — e.g. 'Year 2'",
          "targetCustomer": "string",
          "primaryChannel": "string",
          "goalMetric": "string"
        }
      ]
    },
    {
      "type": "financials",
      "projections": {
        "year1": {"year": 1, "arr": 0, "revenue": 0, "customers": 0, "mrr": 0},
        "year2": {"year": 2, "arr": 0, "revenue": 0, "customers": 0, "mrr": 0},
        "year3": {"year": 3, "arr": 0, "revenue": 0, "customers": 0, "mrr": 0},
        "assumptions": {
          "startingMRR": 0,
          "monthlyGrowthRateY1": 0,
          "monthlyGrowthRateY2": 0,
          "monthlyGrowthRateY3": 0,
          "churnRate": 0,
          "acv": 0
        }
      }
    },
    {
      "type": "ask",
      "raiseAmount": "${input.fundraisingTarget.split(" ")[0]}",
      "roundLabel": "string — e.g. 'Seed Round'",
      "uses": ["string — use of funds 1 with %", "string — use of funds 2 with %", "string — use of funds 3 with %"],
      "milestones18Month": ["string — milestone 1", "string — milestone 2", "string — milestone 3"],
      "pathToSeriesA": "string — 2 sentences on what metrics unlock Series A",
      "founderName": "${input.founderName}",
      "founderTitle": "string — infer from description, e.g. 'CEO & Co-Founder'"
    }
  ]
}

Fill in ALL string placeholders with real, specific, compelling content. Fill in ALL number fields with actual calculated numbers based on the financial model rules. Make the content specific to this startup — no generic filler.`;
}
