export type WineRange = "entry" | "signature" | "single-vineyard";
export type Varietal = "chenin-blanc" | "sauvignon-blanc" | "chardonnay" | "pinotage" | "cabernet-sauvignon" | "syrah" | "merlot" | "blend-white" | "blend-red";

export interface Wine {
  id: string;
  slug: string;
  name: string;
  range: WineRange;
  varietal: Varietal;
  vintage: number;
  availableVintages: number[];
  price: { single: number; case3: number; case6: number; case12: number };
  stock: number;
  bottleImage: string;
  labelColor: string;
  tastingNotes: { nose: string; palate: string; finish: string };
  foodPairing: string[];
  vineyardBlock: string;
  cellaringYears: number;
  alc: number;
  woRegion: string;
  awards: string[];
  winemaker: string;
  shortDescription: string;
  inStock: boolean;
}

export interface ClubTier {
  id: string;
  name: string;
  bottles: 3 | 6 | 12;
  pricePerQuarter: number;
  description: string;
  perks: string[];
  popular?: boolean;
  color: string;
}

export interface TastingExperience {
  id: string;
  name: string;
  tagline: string;
  description: string;
  duration: string;
  price: number;
  priceNote: string;
  groupSize: string;
  includes: string[];
  image: string;
  available: boolean;
}

export interface JournalPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  body: string;
  author: string;
  publishedAt: string;
  readingMinutes: number;
  category: "winemaker" | "harvest" | "food" | "estate";
  image: string;
}

export interface Currency {
  code: "ZAR" | "USD" | "EUR" | "GBP";
  symbol: string;
  rate: number; // vs ZAR
}
