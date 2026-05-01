import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BetterTender — Municipal Procurement Engine",
  description:
    "A high-integrity, Glass Box procurement engine for South African municipalities. Eliminates the discretionary gap through algorithmic adjudication, sealed-bid anonymity, and integrated compliance.",
  keywords: [
    "procurement",
    "municipal",
    "South Africa",
    "supply chain management",
    "B-BBEE",
    "tender",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="bt-grid-bg" />
        {children}
      </body>
    </html>
  );
}
