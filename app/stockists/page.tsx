import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Stockists & Distributors",
  description: "Find Hoek Wines at stockists in South Africa, the UK, USA, and Singapore.",
};

const STOCKISTS = {
  "South Africa": [
    { name: "Wine Cellar",      location: "Cape Town & Johannesburg", url: "#" },
    { name: "Norman Goodfellows", location: "Johannesburg",           url: "#" },
    { name: "Makro Wine",       location: "Nationwide",               url: "#" },
    { name: "Woolworths Wine",  location: "Nationwide",               url: "#" },
    { name: "Caroline's Fine Wine Cellar", location: "Cape Town",     url: "#" },
  ],
  "United Kingdom": [
    { name: "Berry Bros. & Rudd", location: "London",                 url: "#" },
    { name: "Justerini & Brooks", location: "London",                 url: "#" },
    { name: "Hedonism Wines",   location: "London",                   url: "#" },
  ],
  "United States": [
    { name: "Wally's Wine",     location: "Los Angeles",              url: "#" },
    { name: "Acker Wines",      location: "New York",                 url: "#" },
  ],
  "Singapore": [
    { name: "The Straits Wine Company", location: "Singapore",        url: "#" },
    { name: "1855 The Bottle Shop",     location: "Singapore",        url: "#" },
  ],
};

export default function StockistsPage() {
  return (
    <div className="min-h-screen bg-paper pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16">
          <p className="estate-label mb-4">Stockists</p>
          <h1 className="font-serif text-display-xl text-wine mb-4 text-balance">
            Find Hoek wines<br />near you.
          </h1>
          <p className="text-body-md text-muted max-w-xl">
            For the widest range and direct vintage access, shop on this website. For local retail, see our partners below.
          </p>
        </div>

        {/* Shop CTA */}
        <div className="border border-brass/30 bg-brass-pale/20 p-6 mb-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="font-serif text-xl text-wine mb-1">Buy direct from the estate</p>
            <p className="text-body-sm text-muted">Best prices, full range, and access to single-vineyard allocation.</p>
          </div>
          <Link href="/wines" className="btn-wine flex-shrink-0">Shop wines</Link>
        </div>

        {/* Stockists by region */}
        <div className="space-y-12">
          {Object.entries(STOCKISTS).map(([region, list]) => (
            <div key={region}>
              <p className="estate-label mb-5">{region}</p>
              <div className="space-y-0">
                {list.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    className="flex items-center justify-between py-4 border-b border-ink/8 group hover:bg-paper-dark transition-colors duration-300 -mx-2 px-2"
                  >
                    <div>
                      <p className="font-serif text-lg text-wine group-hover:text-brass transition-colors duration-300">
                        {s.name}
                      </p>
                      <p className="text-body-sm text-muted">{s.location}</p>
                    </div>
                    <ExternalLink size={14} className="text-muted group-hover:text-brass transition-colors duration-300 flex-shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Trade enquiries */}
        <div className="mt-20 pt-12 border-t border-ink/8">
          <p className="estate-label mb-4">Trade enquiries</p>
          <h2 className="font-serif text-display-md text-wine mb-4 text-balance">
            Interested in stocking Hoek?
          </h2>
          <p className="text-body-md text-muted mb-6">
            We work with carefully selected partners who share our commitment to provenance and service. Please reach out directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="mailto:trade@hoekwines.co.za" className="btn-wine">Email us</a>
            <a href="https://wa.me/27821234567" className="btn-ghost-wine">WhatsApp trade line</a>
          </div>
        </div>
      </div>
    </div>
  );
}
