"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WINES, RANGE_LABELS } from "@/lib/data";
import WineCard from "@/components/wines/WineCard";
import { cn } from "@/lib/utils";

const RANGES = [
  { id: "all",             label: "All wines" },
  { id: "entry",           label: "Estate Range" },
  { id: "signature",       label: "Signature" },
  { id: "single-vineyard", label: "Single Vineyard" },
];

const VARIETALS = [
  { id: "all",                label: "All varietals" },
  { id: "chenin-blanc",       label: "Chenin Blanc" },
  { id: "sauvignon-blanc",    label: "Sauvignon Blanc" },
  { id: "chardonnay",         label: "Chardonnay" },
  { id: "cabernet-sauvignon", label: "Cabernet Sauvignon" },
  { id: "syrah",              label: "Syrah" },
  { id: "pinotage",           label: "Pinotage" },
  { id: "blend-red",          label: "Red Blend" },
];

export default function WinesPage() {
  const [range, setRange] = useState("all");
  const [varietal, setVarietal] = useState("all");

  const filtered = useMemo(() =>
    WINES.filter((w) =>
      (range === "all" || w.range === range) &&
      (varietal === "all" || w.varietal === varietal)
    ), [range, varietal]
  );

  return (
    <div className="min-h-screen bg-paper pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="estate-label mb-4">The cellar</p>
          <h1 className="font-serif text-display-xl text-wine mb-4 text-balance">
            Twelve wines.<br />Three ranges.
          </h1>
          <p className="text-body-md text-muted">
            From the everyday Chenin to the single-vineyard Ouland Cabernet — every wine made from estate fruit, nothing bought in.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 mb-12">
          {/* Range */}
          <div className="flex flex-wrap gap-2">
            {RANGES.map((r) => (
              <button
                key={r.id}
                onClick={() => setRange(r.id)}
                className={cn(
                  "text-label uppercase tracking-widest px-5 py-2.5 border transition-all duration-300",
                  range === r.id
                    ? "bg-wine border-wine text-paper"
                    : "border-ink/15 text-muted hover:border-wine/40 hover:text-wine"
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
          {/* Varietal */}
          <div className="flex flex-wrap gap-2">
            {VARIETALS.map((v) => (
              <button
                key={v.id}
                onClick={() => setVarietal(v.id)}
                className={cn(
                  "text-micro uppercase tracking-widest px-4 py-2 border transition-all duration-300",
                  varietal === v.id
                    ? "bg-brass border-brass text-paper"
                    : "border-ink/10 text-muted hover:border-brass/40 hover:text-brass"
                )}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* Count */}
        <p className="text-body-sm text-muted mb-8">
          {filtered.length} {filtered.length === 1 ? "wine" : "wines"}
          {range !== "all" || varietal !== "all" ? " — filtered" : ""}
        </p>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${range}-${varietal}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-14"
          >
            {filtered.map((wine, i) => (
              <motion.div
                key={wine.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <WineCard wine={wine} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-serif text-xl text-muted italic">No wines match that selection.</p>
          </div>
        )}

        {/* Free shipping note */}
        <div className="mt-16 pt-8 border-t border-ink/8 text-center">
          <p className="text-body-sm text-muted">
            Free shipping in South Africa on orders over{" "}
            <span className="text-wine font-medium">R1,200</span> (6 bottles or more).
            International orders via Fedex — calculated at checkout.
          </p>
        </div>
      </div>
    </div>
  );
}
