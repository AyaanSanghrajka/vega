import { notFound } from "next/navigation";
import { getDeck } from "@/services/supabase";
import { DeckViewerClient } from "./DeckViewerClient";

interface DeckPageProps {
  params: { id: string };
}

export default async function DeckPage({ params }: DeckPageProps) {
  const deck = await getDeck(params.id);

  if (!deck) {
    notFound();
  }

  return <DeckViewerClient deck={deck} />;
}
