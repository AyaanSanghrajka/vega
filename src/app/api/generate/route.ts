import { NextRequest, NextResponse } from "next/server";
import type { StartupInput } from "@/lib/types";
import { researchStartup } from "@/services/tavily";
import { generateDeck } from "@/services/claude";
import { saveDeck } from "@/services/supabase";

export const maxDuration = 120; // Vercel function timeout in seconds

function streamMessage(
  controller: ReadableStreamDefaultController,
  type: string,
  payload: unknown
) {
  const line = JSON.stringify({ type, payload }) + "\n";
  controller.enqueue(new TextEncoder().encode(line));
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON in request body", code: "INVALID_JSON" },
      { status: 400 }
    );
  }

  // Basic validation
  const input = body as Partial<StartupInput>;
  if (!input.description || !input.industry || !input.stage || !input.fundraisingTarget || !input.founderName) {
    return NextResponse.json(
      {
        error:
          "Missing required fields: description, industry, stage, fundraisingTarget, founderName",
        code: "MISSING_FIELDS",
      },
      { status: 400 }
    );
  }

  const startupInput: StartupInput = {
    description: input.description,
    industry: input.industry,
    stage: input.stage,
    fundraisingTarget: input.fundraisingTarget,
    competitors: input.competitors,
    founderName: input.founderName,
  };

  const stream = new ReadableStream({
    async start(controller) {
      try {
        // Step 1: Research
        streamMessage(controller, "progress", {
          message: "Searching for market size data...",
          step: 1,
          totalSteps: 3,
        });

        const research = await researchStartup(startupInput);

        streamMessage(controller, "progress", {
          message: "Research complete. Writing your deck with Claude AI...",
          step: 2,
          totalSteps: 3,
        });

        // Step 2: Generate
        const deck = await generateDeck(startupInput, research);

        streamMessage(controller, "progress", {
          message: "Saving your deck...",
          step: 3,
          totalSteps: 3,
        });

        // Step 3: Save (non-blocking — don't fail generation if DB save fails)
        saveDeck(deck).catch((err: unknown) =>
          console.error("Background deck save failed:", err)
        );

        // Step 4: Return result
        streamMessage(controller, "complete", { deck });
      } catch (err) {
        const error = err as Error;
        streamMessage(controller, "error", {
          error: error.message || "An unexpected error occurred",
          code: "GENERATION_FAILED",
        });
      } finally {
        controller.close();
      }
    },
  });

  return new NextResponse(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
      "Cache-Control": "no-cache",
      "X-Accel-Buffering": "no",
    },
  });
}
