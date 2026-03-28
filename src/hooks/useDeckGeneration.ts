"use client";

import { useState, useCallback } from "react";
import type { StartupInput, DeckData, GenerationState } from "@/lib/types";
import { GenerationStatus } from "@/lib/types";

interface StreamMessage {
  type: "progress" | "complete" | "error";
  payload: {
    message?: string;
    step?: number;
    totalSteps?: number;
    deck?: DeckData;
    error?: string;
    code?: string;
  };
}

export function useDeckGeneration() {
  const [state, setState] = useState<GenerationState>({
    status: GenerationStatus.IDLE,
    deck: null,
    error: null,
    progressMessage: "",
  });

  const generate = useCallback(async (input: StartupInput) => {
    setState({
      status: GenerationStatus.RESEARCHING,
      deck: null,
      error: null,
      progressMessage: "Analyzing your startup idea...",
    });

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (!response.ok) {
        const err = (await response.json()) as { error: string };
        throw new Error(err.error || "Request failed");
      }

      if (!response.body) {
        throw new Error("No response body from server");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.trim()) continue;
          let msg: StreamMessage;
          try {
            msg = JSON.parse(line) as StreamMessage;
          } catch {
            continue;
          }

          if (msg.type === "progress") {
            setState((prev) => ({
              ...prev,
              status: GenerationStatus.GENERATING,
              progressMessage: msg.payload.message ?? prev.progressMessage,
            }));
          } else if (msg.type === "complete" && msg.payload.deck) {
            setState({
              status: GenerationStatus.SUCCESS,
              deck: msg.payload.deck,
              error: null,
              progressMessage: "Done!",
            });
          } else if (msg.type === "error") {
            setState({
              status: GenerationStatus.ERROR,
              deck: null,
              error: msg.payload.error ?? "Unknown error",
              progressMessage: "",
            });
          }
        }
      }
    } catch (err) {
      const error = err as Error;
      setState({
        status: GenerationStatus.ERROR,
        deck: null,
        error: error.message,
        progressMessage: "",
      });
    }
  }, []);

  const reset = useCallback(() => {
    setState({
      status: GenerationStatus.IDLE,
      deck: null,
      error: null,
      progressMessage: "",
    });
  }, []);

  return { ...state, generate, reset };
}
