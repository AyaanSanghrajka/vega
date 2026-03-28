import { createClient } from "@supabase/supabase-js";
import type { DeckData } from "@/lib/types";

function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error(
      "Supabase environment variables are not set (NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)"
    );
  }

  return createClient(url, serviceKey);
}

export async function saveDeck(deck: DeckData): Promise<void> {
  const supabase = getSupabaseClient();

  const { error } = await supabase.from("decks").insert({
    id: deck.id,
    created_at: deck.createdAt,
    input: deck.input,
    slides: deck.slides,
  });

  if (error) {
    // Log but don't throw — saving to DB is non-critical for MVP
    console.error("Failed to save deck to Supabase:", error.message);
  }
}

export async function getDeck(id: string): Promise<DeckData | null> {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from("decks")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return null;
  }

  return {
    id: data.id as string,
    createdAt: data.created_at as string,
    input: data.input as DeckData["input"],
    slides: data.slides as DeckData["slides"],
  };
}

export async function listDecks(): Promise<
  Array<{ id: string; createdAt: string; companyName: string }>
> {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from("decks")
    .select("id, created_at, slides")
    .order("created_at", { ascending: false })
    .limit(20);

  if (error || !data) {
    return [];
  }

  return data.map((row) => {
    const slides = row.slides as DeckData["slides"];
    const cover = slides[0];
    return {
      id: row.id as string,
      createdAt: row.created_at as string,
      companyName: cover.type === "cover" ? cover.companyName : "Untitled",
    };
  });
}

// Browser-side client (uses anon key)
export function createBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error("Supabase public environment variables are not set");
  }

  return createClient(url, anonKey);
}
