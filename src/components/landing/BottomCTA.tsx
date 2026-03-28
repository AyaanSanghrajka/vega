import Link from "next/link";

export function BottomCTA() {
  return (
    <section
      className="py-32 text-center"
      style={{
        background: "#0F0F0F",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="mx-auto max-w-xl px-6">
        <h2
          className="font-semibold text-white"
          style={{ fontSize: 56, letterSpacing: "-0.025em", lineHeight: 1.05 }}
        >
          Ready to pitch?
        </h2>
        <p className="mt-4 text-[18px] leading-relaxed" style={{ color: "#888888" }}>
          Join founders who stopped spending weeks on decks.
        </p>
        <div className="mt-10 flex items-center justify-center gap-5">
          <Link
            href="/generate"
            className="flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-medium text-black transition-all duration-150 hover:bg-white/90 active:scale-[0.98]"
          >
            Generate your deck →
          </Link>
          <Link
            href="#"
            className="text-[15px] transition-colors duration-150 hover:text-white"
            style={{ color: "#888888" }}
          >
            See an example first
          </Link>
        </div>
      </div>
    </section>
  );
}
