import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import AgeGate from "@/components/layout/AgeGate";
import { CurrencyProvider } from "@/lib/currency-context";

export const metadata: Metadata = {
  title: { default: "Hoek Wines — Stellenbosch Estate", template: "%s | Hoek Wines" },
  description: "Fourth-generation Stellenbosch wine estate. Shop wines, join the club, or visit the cellar door. WO Stellenbosch.",
  keywords: ["Stellenbosch wine", "South Africa wine estate", "chenin blanc", "wine club SA", "cellar door Cape Winelands"],
  openGraph: {
    title: "Hoek Wines — Stellenbosch Estate",
    description: "Fourth-generation family estate making 12 wines across three ranges.",
    type: "website",
    locale: "en_ZA",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body className="antialiased grain">
        <CurrencyProvider>
          <AgeGate />
          <Nav />
          <main>{children}</main>
          <Footer />
        </CurrencyProvider>
      </body>
    </html>
  );
}
