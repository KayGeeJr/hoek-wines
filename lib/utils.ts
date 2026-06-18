import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Currency } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(zarAmount: number, currency: Currency) {
  const amount = zarAmount * currency.rate;
  const formatted = amount >= 1000
    ? (amount / 1000).toFixed(1).replace(/\.0$/, "") + "k"
    : amount.toFixed(currency.code === "ZAR" ? 0 : 0);
  return `${currency.symbol}${new Intl.NumberFormat().format(Math.round(amount))}`;
}

export function rangeLabel(range: string) {
  return { "entry": "Estate Range", "signature": "Signature", "single-vineyard": "Single Vineyard" }[range] ?? range;
}

export function rangeBadgeColor(range: string) {
  return {
    "entry":           "border-vine-light text-vine",
    "signature":       "border-wine-soft text-wine",
    "single-vineyard": "border-brass text-brass",
  }[range] ?? "border-muted text-muted";
}

export function formatVarietal(varietal: string) {
  return varietal.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
