"use client";

import { useCurrency } from "@/lib/currency-context";
import { CURRENCIES } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function CurrencyToggle({ dark = false }: { dark?: boolean }) {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="flex items-center gap-1">
      {CURRENCIES.map((c) => (
        <button
          key={c.code}
          onClick={() => setCurrency(c)}
          className={cn(
            "text-micro uppercase tracking-widest px-2 py-1 transition-colors duration-300",
            currency.code === c.code
              ? dark ? "text-paper" : "text-ink"
              : dark ? "text-paper/30 hover:text-paper/60" : "text-muted hover:text-ink/60"
          )}
        >
          {c.code}
        </button>
      ))}
    </div>
  );
}
