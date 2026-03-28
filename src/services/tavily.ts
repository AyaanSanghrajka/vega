import type { StartupInput, ResearchResult } from "@/lib/types";

interface TavilySearchResponse {
  results: Array<{
    url: string;
    title: string;
    content: string;
    published_date?: string;
    score: number;
  }>;
  query: string;
}

async function tavilySearch(
  query: string,
  maxResults: number = 5
): Promise<ResearchResult[]> {
  const apiKey = process.env.TAVILY_API_KEY;
  if (!apiKey) {
    throw new Error("TAVILY_API_KEY environment variable is not set");
  }

  const response = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      api_key: apiKey,
      query,
      max_results: maxResults,
      search_depth: "basic",
      include_answer: false,
      include_raw_content: false,
    }),
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("Tavily rate limit exceeded. Please try again shortly.");
    }
    throw new Error(
      `Tavily search failed: ${response.status} ${response.statusText}`
    );
  }

  const data = (await response.json()) as TavilySearchResponse;

  return data.results.map((result) => ({
    query,
    url: result.url,
    title: result.title,
    snippet: result.content.slice(0, 500),
    publishedDate: result.published_date,
  }));
}

export async function researchStartup(
  input: StartupInput
): Promise<ResearchResult[]> {
  const industry = input.industry.toLowerCase();
  const description = input.description.slice(0, 100);

  const queries = [
    `${industry} market size 2024 billion`,
    `${description} competitors funding raised`,
    `why now ${industry} trends 2024 2025`,
    `${industry} startup market opportunity investors`,
  ];

  const results = await Promise.all(
    queries.map((query) =>
      tavilySearch(query, 3).catch((err: unknown) => {
        // Return empty array on individual query failure so others still succeed
        console.error(`Tavily query failed: "${query}"`, err);
        return [] as ResearchResult[];
      })
    )
  );

  // Flatten, deduplicate by URL, return top 12 results
  const seen = new Set<string>();
  const flat: ResearchResult[] = [];

  for (const batch of results) {
    for (const r of batch) {
      if (!seen.has(r.url)) {
        seen.add(r.url);
        flat.push(r);
      }
    }
  }

  return flat.slice(0, 12);
}
