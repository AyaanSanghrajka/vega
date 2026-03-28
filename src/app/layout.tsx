import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vega — AI Pitch Deck Generator",
  description:
    "Vega researches your market, writes your narrative, and builds your financial model. Investor-ready in 60 seconds.",
  openGraph: {
    title: "Vega — AI Pitch Deck Generator",
    description:
      "Vega researches your market, writes your narrative, and builds your financial model. Investor-ready in 60 seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.className}>
      <body className="min-h-screen bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
