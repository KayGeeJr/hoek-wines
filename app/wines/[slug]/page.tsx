"use client";

import { useState, useRef } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { WINES } from "@/lib/data";
import { cn, rangeLabel, rangeBadgeColor, formatPrice, formatVarietal } from "@/lib/utils";
import { useCurrency } from "@/lib/currency-context";
import { ArrowLeft, Check, Award } from "lucide-react";

const QTY_OPTIONS = [
  { qty: 1,  label: "1 bottle",   key: "single"  },
  { qty: 3,  label: "3 bottles",  key: "case3"   },
  { qty: 6,  label: "6 bottles",  key: "case6"   },
  { qty: 12, label: "12 bottles", key: "case12"  },
] as const;

interface Props { params: { slug: string } }

export default function WineDetailPage({ params }: Props) {
  const wine = WINES.find((w) => w.slug === params.slug);
  if (!wine) notFound();

  const { currency } = useCurrency();
  const [selectedQty, setSelectedQty] = useState<typeof QTY_OPTIONS[number]>(QTY_OPTIONS[0]);
  const [selectedVintage, setSelectedVintage] = useState(wine.vintage);
  const [added, setAdded] = useState(false);

  const bottleRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: bottleRef, offset: ["start start", "end start"] });
  const bottleY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  function handleAdd() {
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="min-h-screen bg-paper">
      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20">
        <Link href="/wines" className="inline-flex items-center gap-2 text-muted hover:text-wine transition-colors duration-300 mb-12 text-body-sm">
          <ArrowLeft size={13} /> Back to wines
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* ── Sticky bottle column ─────────────────────────────────────────── */}
          <div ref={bottleRef} className="lg:sticky lg:top-28">
            <motion.div
              style={{ y: bottleY }}
              className="relative flex items-center justify-center"
              style={{
                background: `radial-gradient(ellipse at center, ${wine.labelColor}50 0%, transparent 65%)`,
                aspectRatio: "3/4",
              }}
            >
              <Image
                src={wine.bottleImage}
                alt={wine.name}
                width={280}
                height={560}
                className="object-contain h-4/5 w-auto drop-shadow-2xl"
                priority
              />
            </motion.div>

            {/* Awards */}
            {wine.awards.length > 0 && (
              <div className="mt-8 space-y-2">
                {wine.awards.map((a) => (
                  <div key={a} className="flex items-center gap-2">
                    <Award size={12} className="text-brass flex-shrink-0" />
                    <p className="text-body-sm text-muted italic">{a}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── Detail column — scrolls past sticky bottle ─────────────────── */}
          <div>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className={cn("range-badge", rangeBadgeColor(wine.range))}>
                  {rangeLabel(wine.range)}
                </span>
                <span className="vintage text-muted">{wine.vintage}</span>
              </div>
              <h1 className="font-serif text-display-lg text-wine mb-2 text-balance">
                {wine.name}
              </h1>
              <p className="varietal text-lg text-muted">{formatVarietal(wine.varietal)}</p>
            </div>

            {/* Vintage selector */}
            {wine.availableVintages.length > 1 && (
              <div className="mb-8">
                <p className="estate-label mb-3">Vintage</p>
                <div className="flex flex-wrap gap-2">
                  {wine.availableVintages.map((v) => (
                    <motion.button
                      key={v}
                      onClick={() => setSelectedVintage(v)}
                      whileTap={{ scale: 0.97 }}
                      className={cn(
                        "px-4 py-2 border text-body-sm transition-all duration-300",
                        selectedVintage === v
                          ? "bg-wine border-wine text-paper"
                          : "border-ink/15 text-muted hover:border-wine text-wine"
                      )}
                    >
                      {v}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Tasting notes — scroll in line by line */}
            <div className="mb-10 space-y-5">
              {[
                { label: "Nose",    text: wine.tastingNotes.nose },
                { label: "Palate",  text: wine.tastingNotes.palate },
                { label: "Finish",  text: wine.tastingNotes.finish },
              ].map(({ label, text }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="estate-label mb-1">{label}</p>
                  <p className="text-body-md text-ink/70 leading-relaxed font-serif italic">{text}</p>
                </motion.div>
              ))}
            </div>

            <div className="rule mb-8" />

            {/* Meta grid */}
            <div className="grid grid-cols-2 gap-4 mb-8 text-body-sm">
              <div>
                <p className="estate-label mb-1">Vineyard</p>
                <p className="text-ink/60">{wine.vineyardBlock}</p>
              </div>
              <div>
                <p className="estate-label mb-1">Cellaring</p>
                <p className="text-ink/60">Up to {wine.cellaringYears} years</p>
              </div>
              <div>
                <p className="estate-label mb-1">Alcohol</p>
                <p className="text-ink/60">{wine.alc}% alc/vol</p>
              </div>
              <div>
                <p className="estate-label mb-1">Origin</p>
                <p className="text-ink/60">WO {wine.woRegion}</p>
              </div>
            </div>

            {/* Food pairing */}
            <div className="mb-8">
              <p className="estate-label mb-3">Food pairing</p>
              <div className="flex flex-wrap gap-2">
                {wine.foodPairing.map((f) => (
                  <span key={f} className="text-body-sm text-ink/60 border border-ink/10 px-3 py-1.5">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="rule mb-8" />

            {/* Qty selector */}
            <div className="mb-6">
              <p className="estate-label mb-3">Quantity</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {QTY_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => setSelectedQty(opt)}
                    className={cn(
                      "flex flex-col items-center py-3 px-2 border transition-all duration-300",
                      selectedQty.key === opt.key
                        ? "bg-wine border-wine text-paper"
                        : "border-ink/15 text-muted hover:border-wine hover:text-wine"
                    )}
                  >
                    <span className="font-serif text-lg">{opt.qty}</span>
                    <span className="text-micro uppercase tracking-wider mt-0.5">
                      {opt.qty === 1 ? "bottle" : "bottles"}
                    </span>
                    <span className="text-micro mt-1 opacity-70">
                      {formatPrice(wine.price[opt.key], currency)}
                    </span>
                  </button>
                ))}
              </div>
              {selectedQty.qty >= 6 && (
                <p className="text-micro text-vine mt-2 uppercase tracking-widest">
                  Free shipping in SA included
                </p>
              )}
            </div>

            {/* Price + Add */}
            <div className="flex items-center gap-4">
              <div>
                <p className="font-serif text-3xl text-wine">
                  {formatPrice(wine.price[selectedQty.key], currency)}
                </p>
                <p className="text-micro text-muted uppercase tracking-widest">
                  {selectedQty.qty > 1 ? `${formatPrice(wine.price.single, currency)} per bottle` : "per bottle"}
                </p>
              </div>
              <motion.button
                onClick={handleAdd}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "flex-1 btn-wine py-4 justify-center transition-all duration-500",
                  added && "bg-vine border-vine"
                )}
              >
                {added ? (
                  <><Check size={14} /> Added to cart</>
                ) : (
                  `Add to cart — ${selectedQty.label}`
                )}
              </motion.button>
            </div>

            {/* Club upsell */}
            <div className="mt-6 p-4 border border-brass/30 bg-brass-pale/30">
              <p className="text-body-sm text-wine">
                <span className="font-medium">Club members save 15%</span> on all purchases.{" "}
                <Link href="/club" className="underline underline-offset-2 hover:text-brass transition-colors duration-300">
                  Join the Hoek Club →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
