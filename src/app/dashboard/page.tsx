import Link from "next/link";
import { listDecks } from "@/services/supabase";
import { ArrowRight, Plus } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let decks: Array<{ id: string; createdAt: string; companyName: string }> = [];

  try {
    decks = await listDecks();
  } catch {
    // Supabase not configured — show empty state
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-4 py-12">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Your Decks</h1>
            <p className="mt-1 text-gray-400">
              {decks.length} deck{decks.length !== 1 ? "s" : ""} generated
            </p>
          </div>
          <Link
            href="/generate"
            className="flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all hover:bg-white/90"
          >
            <Plus className="h-4 w-4" />
            New Deck
          </Link>
        </div>

        {decks.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/5 bg-white/[0.02] py-24 text-center">
            <p className="text-xl font-semibold text-white">No decks yet</p>
            <p className="mt-2 text-gray-400">
              Generate your first investor-ready pitch deck
            </p>
            <Link
              href="/generate"
              className="mt-6 flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-white/90"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {decks.map((deck) => (
              <Link
                key={deck.id}
                href={`/deck/${deck.id}`}
                className="group rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition-all hover:border-white/12 hover:bg-white/[0.05]"
              >
                <div className="mb-3 h-24 rounded-xl bg-white/[0.04] border border-white/8 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white/40">
                    {deck.companyName.charAt(0)}
                  </span>
                </div>
                <h3 className="font-semibold text-white group-hover:text-white/80 transition-colors">
                  {deck.companyName}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {new Date(deck.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
                <div className="mt-3 flex items-center gap-1 text-xs text-white/50 opacity-0 transition-all group-hover:opacity-100">
                  View deck <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
