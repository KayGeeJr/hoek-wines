"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Currency } from "./types";
import { CURRENCIES } from "./data";

interface CurrencyCtx { currency: Currency; setCurrency: (c: Currency) => void }
const Ctx = createContext<CurrencyCtx>({ currency: CURRENCIES[0], setCurrency: () => {} });

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]);
  return <Ctx.Provider value={{ currency, setCurrency }}>{children}</Ctx.Provider>;
}

export function useCurrency() { return useContext(Ctx); }
