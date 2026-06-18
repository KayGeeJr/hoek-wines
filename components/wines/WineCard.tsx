"use client";

import Link from "next/link";
import Image from "next/image";
import { Wine } from "@/lib/types";
import { cn, rangeLabel, rangeBadgeColor, formatPrice, formatVarietal } from "@/lib/utils";
import { useCurrency } from "@/lib/currency-context";
import { ArrowRight } from "lucide-react";

interface Props { wine: Wine; minimal?: boolean }

export default function WineCard({ wine, minimal = false }: Props) {
  const { currency } = useCurrency();

  return (
    <Link
      href={`/wines/${wine.slug}`}
      className="group flex flex-col"
    >
      {/* Bottle image area */}
      <div
        className="relative flex items-center justify-center overflow-hidden mb-6"
        style={{
          aspectRatio: "3/4",
          background: `radial-gradient(ellipse at center, ${wine.labelColor}40 0%, transparent 70%)`,
          backgroundColor: "#E8DFC8",
        }}
      >
        <Image
          src={wine.bottleImage}
          alt={wine.name}
          width={180}
          height={360}
          className="object-contain h-4/5 w-auto transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        {/* Stock warning */}
        {wine.stock <= 12 && (
          <div className="absolute bottom-4 left-4 right-4 text-center">
            <span className="text-micro uppercase tracking-widest text-wine/60 bg-paper/80 px-2 py-1">
              {wine.stock <= 6 ? `Only ${wine.stock} remaining` : "Limited stock"}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className={cn("range-badge text-micro", rangeBadgeColor(wine.range))}>
            {rangeLabel(wine.range)}
          </span>
          <span className="vintage text-body-sm text-muted">{wine.vintage}</span>
        </div>

        <h3 className="font-serif text-xl text-wine mb-1 group-hover:text-brass transition-colors duration-300 text-balance">
          {wine.name}
        </h3>
        <p className="varietal text-body-sm text-muted mb-3">{formatVarietal(wine.varietal)}</p>

        {!minimal && (
          <p className="text-body-sm text-ink/50 leading-relaxed line-clamp-2 mb-4">
            {wine.shortDescription}
          </p>
        )}

        <div className="flex items-center justify-between">
          <span className="font-serif text-lg text-wine">
            {formatPrice(wine.price.single, currency)}
          </span>
          <span className="flex items-center gap-1 text-label uppercase tracking-widest text-muted group-hover:text-brass transition-colors duration-300">
            View <ArrowRight size={11} />
          </span>
        </div>
      </div>
    </Link>
  );
}
