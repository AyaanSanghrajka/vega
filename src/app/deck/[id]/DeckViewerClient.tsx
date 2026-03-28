"use client";

import type { DeckData } from "@/lib/types";
import { DeckOutput } from "@/components/generate/DeckOutput";
import { useRouter } from "next/navigation";

interface DeckViewerClientProps {
  deck: DeckData;
}

export function DeckViewerClient({ deck }: DeckViewerClientProps) {
  const router = useRouter();

  return (
    <DeckOutput
      deck={deck}
      onReset={() => router.push("/generate")}
    />
  );
}
