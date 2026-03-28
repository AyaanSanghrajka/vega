"use client";

import Link from "next/link";

function VegaLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M2 4L10 16L18 4"
        stroke="white"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Navbar() {
  return (
    <nav
      className="fixed left-0 right-0 top-0 z-50 flex h-14 items-center justify-between px-6"
      style={{
        background: "rgba(0,0,0,0.80)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Wordmark */}
      <Link href="/" className="flex items-center gap-2">
        <VegaLogo />
        <span className="text-[18px] font-semibold tracking-tight text-white">
          Vega
        </span>
      </Link>

      {/* Right */}
      <div className="flex items-center gap-1">
        <Link
          href="/dashboard"
          className="px-3 py-1.5 text-[14px] text-white/60 transition-opacity duration-150 hover:text-white/100"
        >
          Sign in
        </Link>
        <Link
          href="/generate"
          className="flex h-8 items-center rounded-full bg-white px-4 text-[14px] font-medium text-black transition-all duration-150 hover:bg-white/90 active:scale-[0.98]"
        >
          Get started →
        </Link>
      </div>
    </nav>
  );
}
