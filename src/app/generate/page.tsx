"use client";

import { useState } from "react";
import Link from "next/link";
import { useDeckGeneration } from "@/hooks/useDeckGeneration";
import { GenerationStatus, type StartupInput } from "@/lib/types";
import { InputForm } from "@/components/generate/InputForm";
import { LoadingState } from "@/components/generate/LoadingState";
import { DeckOutput } from "@/components/generate/DeckOutput";
import { DeckPreviewPanel } from "@/components/generate/DeckPreviewPanel";

export default function GeneratePage() {
  const { status, deck, error, progressMessage, generate, reset } = useDeckGeneration();
  const [formPreview, setFormPreview] = useState<Partial<StartupInput>>({
    industry: "SaaS",
    stage: "Idea stage",
    fundraisingTarget: "$1M Seed",
  });

  const isLoading =
    status === GenerationStatus.RESEARCHING ||
    status === GenerationStatus.GENERATING;

  // Full-screen deck viewer
  if (status === GenerationStatus.SUCCESS && deck) {
    return <DeckOutput deck={deck} onReset={reset} />;
  }

  // Loading — full screen with progress bar
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <LoadingState serverMessage={progressMessage} />
      </div>
    );
  }

  // Input form — split layout
  return (
    <div className="min-h-screen bg-black">
      {/* Minimal top nav */}
      <header
        className="fixed top-0 left-0 right-0 z-40 flex h-14 items-center justify-between px-6"
        style={{
          background: "rgba(0,0,0,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <Link
          href="/"
          className="text-[18px] font-semibold text-white tracking-tight"
        >
          Vega
        </Link>
        <p className="text-[13px]" style={{ color: "#555555" }}>
          Generate a deck
        </p>
      </header>

      {/* Split layout */}
      <div className="flex min-h-screen pt-14">
        {/* Left — form */}
        <div
          className="flex w-1/2 flex-col justify-center px-16 py-16"
          style={{ borderRight: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="max-w-md w-full mx-auto">
            <h1
              className="text-[36px] font-semibold tracking-[-0.025em] text-white mb-2"
            >
              Your deck starts here.
            </h1>
            <p className="mb-10 text-[15px]" style={{ color: "#888888" }}>
              Fill in your startup details. Vega handles the research and writing.
            </p>

            <InputForm
              onSubmit={generate}
              isLoading={isLoading}
              onChange={setFormPreview}
            />

            {/* Error */}
            {status === GenerationStatus.ERROR && error && (
              <div
                className="mt-5 rounded-lg p-4"
                style={{
                  background: "rgba(239,68,68,0.08)",
                  border: "1px solid rgba(239,68,68,0.2)",
                }}
              >
                <p className="text-[13px] font-medium text-red-400">Generation failed</p>
                <p className="mt-1 text-[13px]" style={{ color: "rgba(239,68,68,0.7)" }}>
                  {error}
                </p>
                <button
                  onClick={reset}
                  className="mt-2 text-[13px] text-red-400 underline hover:text-red-300"
                >
                  Try again
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right — live preview */}
        <div
          className="flex w-1/2 flex-col justify-center px-12 py-16"
          style={{ background: "#000000" }}
        >
          <div className="max-w-lg w-full mx-auto h-[calc(100vh-112px)]">
            <DeckPreviewPanel input={formPreview} />
          </div>
        </div>
      </div>
    </div>
  );
}
