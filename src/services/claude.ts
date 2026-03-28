import Anthropic from "@anthropic-ai/sdk";
import type { StartupInput, ResearchResult, DeckData } from "@/lib/types";
import { buildDeckGenerationPrompt } from "@/lib/prompts";
import { extractJsonFromMarkdown, generateId } from "@/lib/utils";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

interface ClaudeError extends Error {
  status?: number;
  code?: string;
}

export async function generateDeck(
  input: StartupInput,
  research: ResearchResult[]
): Promise<DeckData> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY environment variable is not set");
  }

  const prompt = buildDeckGenerationPrompt(input, research);

  let rawContent: string;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 8192,
      system:
        "You are an expert pitch deck writer. You always return valid JSON exactly matching the schema provided. Never include markdown code blocks, explanations, or text outside the JSON object.",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const block = message.content[0];
    if (block.type !== "text") {
      throw new Error("Unexpected response type from Claude API");
    }
    rawContent = block.text;
  } catch (err) {
    const error = err as ClaudeError;
    if (error.status === 401) {
      throw new Error("Invalid Anthropic API key. Check ANTHROPIC_API_KEY.");
    }
    if (error.status === 429) {
      throw new Error(
        "Anthropic rate limit exceeded. Please try again shortly."
      );
    }
    if (error.status === 529) {
      throw new Error("Anthropic API is overloaded. Please try again.");
    }
    throw new Error(`Claude API error: ${error.message}`);
  }

  // Parse the JSON response
  let parsedSlides: DeckData["slides"];
  try {
    const cleaned = extractJsonFromMarkdown(rawContent);
    const parsed = JSON.parse(cleaned) as { slides: DeckData["slides"] };
    parsedSlides = parsed.slides;
  } catch {
    // Second attempt: try to extract JSON object from the raw text
    const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error(
        "Claude returned invalid JSON. Generation failed — please try again."
      );
    }
    try {
      const parsed = JSON.parse(jsonMatch[0]) as { slides: DeckData["slides"] };
      parsedSlides = parsed.slides;
    } catch {
      throw new Error(
        "Could not parse Claude response as JSON. Please try again."
      );
    }
  }

  if (!Array.isArray(parsedSlides) || parsedSlides.length !== 12) {
    throw new Error(
      `Expected 12 slides, got ${Array.isArray(parsedSlides) ? parsedSlides.length : "non-array"}. Please try again.`
    );
  }

  const deck: DeckData = {
    id: generateId(),
    createdAt: new Date().toISOString(),
    input,
    slides: parsedSlides as DeckData["slides"],
  };

  return deck;
}
