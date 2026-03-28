import { NextRequest, NextResponse } from "next/server";
import type { StartupInput } from "@/lib/types";
import { researchStartup } from "@/services/tavily";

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

  const input = body as Partial<StartupInput>;
  if (!input.description || !input.industry) {
    return NextResponse.json(
      { error: "Missing required fields: description, industry", code: "MISSING_FIELDS" },
      { status: 400 }
    );
  }

  try {
    const results = await researchStartup(input as StartupInput);
    return NextResponse.json({ results });
  } catch (err) {
    const error = err as Error;
    return NextResponse.json(
      { error: error.message, code: "RESEARCH_FAILED" },
      { status: 500 }
    );
  }
}
