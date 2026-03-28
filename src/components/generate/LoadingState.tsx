"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "Analyzing your startup idea...",
  "Searching for market size data...",
  "Researching your competitors...",
  "Writing your problem and solution...",
  "Building your financial model...",
  "Designing your go-to-market strategy...",
  "Finalizing your deck...",
];

interface LoadingStateProps {
  serverMessage?: string;
  isComplete?: boolean;
}

export function LoadingState({ serverMessage, isComplete }: LoadingStateProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (isComplete) return;
    const interval = setInterval(() => {
      setMessageIndex((i) => (i + 1) % MESSAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isComplete]);

  const displayMessage = serverMessage || MESSAGES[messageIndex];

  return (
    <>
      {/* Top progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[9999] h-[2px]" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div
          className={isComplete ? "progress-bar-done" : "progress-bar-run"}
          style={{ height: "100%", background: "#ffffff" }}
        />
      </div>

      {/* Center content */}
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        {/* Status text */}
        <p
          key={displayMessage}
          className="text-[24px] font-medium text-white"
          style={{ maxWidth: 420 }}
        >
          {displayMessage}
        </p>

        {/* Pulsing gray dot */}
        {!isComplete && (
          <span
            className="pulse-dot block h-2 w-2 rounded-full"
            style={{ background: "#555555" }}
          />
        )}
      </div>
    </>
  );
}
