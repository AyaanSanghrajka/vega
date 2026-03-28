"use client";

import { useState } from "react";
import type { DeckData, SlideData } from "@/lib/types";
import { SlideRenderer } from "@/components/slides/SlideRenderer";
import { useSlideNavigation } from "@/hooks/useSlideNavigation";
import { ChevronLeft, ChevronRight, Edit3, Download, Share2, RotateCcw } from "lucide-react";

const SLIDE_LABELS: Record<SlideData["type"], string> = {
  cover: "Cover",
  problem: "Problem",
  solution: "Solution",
  whynow: "Why Now",
  marketsize: "Market Size",
  product: "Product",
  businessmodel: "Business Model",
  traction: "Traction",
  competition: "Competition",
  gotomarket: "Go-To-Market",
  financials: "Financials",
  ask: "The Ask",
};

interface DeckOutputProps {
  deck: DeckData;
  onReset: () => void;
}

export function DeckOutput({ deck, onReset }: DeckOutputProps) {
  const { currentSlide, goTo, next, prev } = useSlideNavigation(deck.slides.length);
  const [isEditing, setIsEditing] = useState(false);

  const slide = deck.slides[currentSlide];

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "#000000" }}
    >
      {/* ── Left Sidebar ─────────────────────────────────────────────── */}
      <aside
        className="flex w-[260px] shrink-0 flex-col overflow-hidden"
        style={{
          background: "#0A0A0A",
          borderRight: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Wordmark */}
        <div
          className="flex items-center px-5 py-4"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          <span className="text-[17px] font-semibold text-white tracking-tight">Vega</span>
        </div>

        {/* Deck title */}
        <div className="px-5 py-3">
          <p
            className="text-[10px] font-medium uppercase tracking-[0.1em]"
            style={{ color: "#444444" }}
          >
            Your Deck
          </p>
          <p className="mt-0.5 text-[13px] text-white truncate font-medium">
            {deck.slides[0].type === "cover"
              ? deck.slides[0].companyName
              : "Untitled"}
          </p>
        </div>

        {/* Slide list */}
        <div className="flex-1 overflow-y-auto px-3 pb-4">
          {deck.slides.map((s, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="mb-0.5 flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors duration-100"
              style={{
                background: i === currentSlide ? "rgba(255,255,255,0.07)" : "transparent",
              }}
              onMouseEnter={(e) => {
                if (i !== currentSlide)
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.04)";
              }}
              onMouseLeave={(e) => {
                if (i !== currentSlide)
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              }}
            >
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-semibold"
                style={{
                  background: i === currentSlide ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.05)",
                  color: i === currentSlide ? "#ffffff" : "#555555",
                }}
              >
                {i + 1}
              </span>
              <span
                className="truncate text-[13px] font-medium"
                style={{ color: i === currentSlide ? "#ffffff" : "#666666" }}
              >
                {SLIDE_LABELS[s.type]}
              </span>
            </button>
          ))}
        </div>

        {/* Export buttons */}
        <div
          className="p-4 space-y-1.5"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <button
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors duration-100"
            style={{
              border: "1px solid rgba(255,255,255,0.10)",
              background: "rgba(255,255,255,0.04)",
              color: "#CCCCCC",
            }}
          >
            <Download className="h-3.5 w-3.5" />
            Export PDF
          </button>
          <button
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors duration-100"
            style={{
              border: "1px solid rgba(255,255,255,0.10)",
              background: "rgba(255,255,255,0.04)",
              color: "#CCCCCC",
            }}
          >
            <Share2 className="h-3.5 w-3.5" />
            Share Link
          </button>
          <button
            onClick={onReset}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors duration-100"
            style={{ color: "#555555" }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            New Deck
          </button>
        </div>
      </aside>

      {/* ── Main Content ──────────────────────────────────────────────── */}
      <main className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <div
          className="flex items-center justify-between px-6 py-3"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="flex items-center gap-3">
            <span className="text-[13px] font-medium text-white">
              {SLIDE_LABELS[slide.type]}
            </span>
            <span className="text-[13px]" style={{ color: "#444444" }}>
              {currentSlide + 1} / {deck.slides.length}
            </span>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors duration-100"
            style={{
              background: isEditing ? "rgba(255,255,255,0.08)" : "transparent",
              color: isEditing ? "#ffffff" : "#666666",
            }}
          >
            <Edit3 className="h-3.5 w-3.5" />
            {isEditing ? "Done" : "Edit slide"}
          </button>
        </div>

        {/* Slide viewer */}
        <div className="relative flex flex-1 items-center justify-center p-8 overflow-hidden">
          <button
            onClick={prev}
            disabled={currentSlide === 0}
            className="absolute left-4 z-10 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-150 disabled:opacity-20 active:scale-[0.96]"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.10)",
              color: "#ffffff",
            }}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {/* Slide 16:9 */}
          <div
            className="relative w-full overflow-hidden rounded-xl"
            style={{
              aspectRatio: "16/9",
              maxHeight: "calc(100vh - 160px)",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.06)",
            }}
          >
            <SlideRenderer slide={slide} />
          </div>

          <button
            onClick={next}
            disabled={currentSlide === deck.slides.length - 1}
            className="absolute right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-150 disabled:opacity-20 active:scale-[0.96]"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.10)",
              color: "#ffffff",
            }}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Dot navigation */}
        <div className="flex items-center justify-center gap-1.5 pb-4">
          {deck.slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="rounded-full transition-all duration-200"
              style={{
                height: 4,
                width: i === currentSlide ? 20 : 4,
                background: i === currentSlide
                  ? "rgba(255,255,255,0.7)"
                  : "rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
