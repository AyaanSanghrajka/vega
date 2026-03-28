import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { SocialProof } from "@/components/landing/SocialProof";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { BottomCTA } from "@/components/landing/BottomCTA";

export default function LandingPage() {
  return (
    <main className="bg-black">
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <BottomCTA />

      <footer
        className="flex items-center justify-between px-6"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: 32,
          paddingBottom: 32,
        }}
      >
        <span className="text-[15px] font-semibold text-white">Vega</span>
        <span className="text-[13px]" style={{ color: "#888888" }}>
          Built for founders
        </span>
        <span className="text-[13px]" style={{ color: "#888888" }}>
          © 2026
        </span>
      </footer>
    </main>
  );
}
