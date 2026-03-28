# Vega — AI Pitch Deck Generator

## Project Purpose
Vega generates complete 12-slide investor-ready pitch decks from a startup description. It uses Claude for content generation and Tavily for live web research to produce real market data, not hallucinated numbers.

## Tech Stack
- Next.js 14 App Router, TypeScript strict mode
- Tailwind CSS + shadcn/ui
- Anthropic Claude API (claude-sonnet-4-6) for generation
- Tavily API for live market research
- Supabase for auth and database
- Vercel for deployment

## Architecture
- src/app/api/ — API routes (generation, research)
- src/components/slides/ — One component per slide type
- src/services/ — All external API calls isolated here
- src/lib/prompts.ts — All prompt templates centralized here
- src/lib/types.ts — Single source of truth for all types

## Critical Rules
- Never hardcode API keys. Always use process.env
- All API calls go through src/services/, never directly in components
- All prompt templates live in src/lib/prompts.ts only
- Every slide component receives a typed SlideData prop
- The market size slide must always include source citations

## Conventions
- Use conventional commits (feat:, fix:, chore:)
- Never commit directly to main
- All components use named exports
- Use async/await, never .then() chains

## Architecture Decisions Made During Build
- Used streaming via ReadableStream for the generation API so the frontend can show progress
- Supabase row saved after generation completes, not during streaming
- Financial model: Year1 conservative, Year2 = 3x Year1, Year3 = 2.5x Year2
- Market size concentric circle SVG is rendered inline (no external chart lib dependency)
- Competition 2x2 matrix is a pure SVG (no recharts) for pixel-perfect positioning
- Recharts is used only for the financials bar chart (FinancialsSlide)
- All slides are 16:9 ratio enforced via aspect-video class
- shadcn/ui components are hand-copied (not CLI-installed) to avoid interactive prompts
