"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CLUB_TIERS } from "@/lib/data";
import { cn, formatPrice } from "@/lib/utils";
import { useCurrency } from "@/lib/currency-context";
import { Check, ChevronRight } from "lucide-react";

type Step = "select" | "details" | "confirm";

export default function ClubPage() {
  const { currency } = useCurrency();
  const [selectedTier, setSelectedTier] = useState(CLUB_TIERS[1]);
  const [step, setStep] = useState<Step>("select");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    setJoined(true);
  }

  if (joined) {
    return (
      <div className="min-h-screen bg-wine flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md text-center"
        >
          <p className="font-serif text-7xl text-paper/10 mb-8">H</p>
          <div className="rule-brass mx-auto mb-8" />
          <p className="estate-label text-brass mb-4">Welcome to the Hoek Club</p>
          <h2 className="font-serif text-display-lg text-paper mb-4 text-balance">
            {selectedTier.name}.<br />Quarterly shipment confirmed.
          </h2>
          <p className="text-body-sm text-paper/50 leading-relaxed mb-8">
            Your first shipment will be curated and dispatched within 3 weeks. You will receive a winemaker's note with each box.
          </p>
          <Link href="/wines" className="btn-brass">Shop more wines</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* Hero */}
      <section className="bg-wine pt-36 pb-24 px-6 text-center">
        <p className="estate-label text-brass mb-6">The Hoek Club</p>
        <h1 className="font-serif text-display-xl text-paper mb-6 text-balance max-w-3xl mx-auto">
          The cellar before<br />anyone else.
        </h1>
        <p className="text-body-lg text-paper/50 max-w-md mx-auto">
          Quarterly wine shipments, member pricing, pre-release allocation, and the occasional private dinner. Three tiers to suit how seriously you drink.
        </p>
      </section>

      {/* Tier cards */}
      <section className="py-section px-6">
        <div className="max-w-5xl mx-auto">
          <p className="estate-label text-center mb-12">Choose your tier</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CLUB_TIERS.map((tier) => (
              <motion.div
                key={tier.id}
                onClick={() => setSelectedTier(tier)}
                whileHover={{ y: -2 }}
                className={cn(
                  "relative p-8 cursor-pointer border-2 transition-all duration-500",
                  tier.popular ? "bg-wine border-wine" : "bg-paper-dark border-transparent",
                  selectedTier.id === tier.id && "border-brass",
                  !tier.popular && selectedTier.id !== tier.id && "hover:border-ink/20"
                )}
              >
                {tier.popular && (
                  <span className="absolute -top-3 left-6 estate-label text-wine bg-brass px-4 py-1">
                    Most popular
                  </span>
                )}
                <p className={cn("estate-label mb-2", tier.popular ? "text-brass" : "text-muted")}>
                  {tier.bottles} bottles / quarter
                </p>
                <p className={cn("font-serif text-3xl mb-1", tier.popular ? "text-paper" : "text-wine")}>
                  {tier.name}
                </p>
                <p className={cn("font-serif text-xl mb-6", tier.popular ? "text-paper/60" : "text-muted")}>
                  {formatPrice(tier.pricePerQuarter, currency)}<span className="text-sm font-sans">/quarter</span>
                </p>
                <p className={cn("text-body-sm leading-relaxed mb-6", tier.popular ? "text-paper/60" : "text-ink/60")}>
                  {tier.description}
                </p>
                <ul className="space-y-2.5">
                  {tier.perks.map((perk) => (
                    <li key={perk} className={cn("flex items-start gap-2.5 text-body-sm", tier.popular ? "text-paper/70" : "text-ink/60")}>
                      <Check size={13} className={cn("mt-0.5 flex-shrink-0", tier.popular ? "text-brass" : "text-vine")} />
                      {perk}
                    </li>
                  ))}
                </ul>

                {selectedTier.id === tier.id && (
                  <motion.div
                    layoutId="selected-indicator"
                    className="absolute bottom-4 right-4 w-3 h-3 rounded-full bg-brass"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Signup flow */}
      <section className="pb-section px-6">
        <div className="max-w-md mx-auto">
          <div className="border border-ink/10 p-8 bg-paper-dark">
            <p className="estate-label mb-2">Join: {selectedTier.name}</p>
            <p className="font-serif text-2xl text-wine mb-6">
              {formatPrice(selectedTier.pricePerQuarter, currency)}/quarter
            </p>

            <AnimatePresence mode="wait">
              {step === "select" && (
                <motion.div key="select" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="text-body-sm text-muted mb-6 leading-relaxed">
                    Billed quarterly. Cancel or pause anytime from your account dashboard. First shipment dispatched within 3 weeks.
                  </p>
                  <button onClick={() => setStep("details")} className="btn-wine w-full justify-center">
                    Continue <ChevronRight size={14} />
                  </button>
                </motion.div>
              )}

              {step === "details" && (
                <motion.form
                  key="details"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  onSubmit={(e) => { e.preventDefault(); setStep("confirm"); }}
                  className="space-y-4"
                >
                  <div>
                    <label className="estate-label block mb-2">Full name</label>
                    <input
                      required value={name} onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-paper border border-ink/15 px-4 py-3 text-body-sm text-ink placeholder:text-muted outline-none focus:border-brass transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="estate-label block mb-2">Email</label>
                    <input
                      type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="w-full bg-paper border border-ink/15 px-4 py-3 text-body-sm text-ink placeholder:text-muted outline-none focus:border-brass transition-colors duration-300"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep("select")} className="btn-ghost-wine flex-1 justify-center py-3">
                      Back
                    </button>
                    <button type="submit" className="btn-wine flex-1 justify-center py-3">
                      Continue
                    </button>
                  </div>
                </motion.form>
              )}

              {step === "confirm" && (
                <motion.div
                  key="confirm"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="space-y-3 mb-6 text-body-sm">
                    {[
                      ["Tier",       selectedTier.name],
                      ["Bottles",    `${selectedTier.bottles} per quarter`],
                      ["Amount",     `${formatPrice(selectedTier.pricePerQuarter, currency)} / quarter`],
                      ["Name",       name],
                      ["Email",      email],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between border-b border-ink/6 pb-2">
                        <span className="text-muted">{k}</span>
                        <span className="text-ink">{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep("details")} className="btn-ghost-wine flex-1 justify-center py-3">
                      Edit
                    </button>
                    <button onClick={handleJoin} className="btn-wine flex-1 justify-center py-3">
                      Confirm
                    </button>
                  </div>
                  <p className="text-micro text-muted text-center mt-4">
                    Card details collected on next step via Stripe
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Policy note */}
      <section className="pb-20 px-6 max-w-2xl mx-auto text-center">
        <div className="rule mb-8" />
        <p className="text-body-sm text-muted leading-relaxed">
          Memberships are billed quarterly. You may pause or cancel at any time with 7 days' notice before the next billing date. No minimum commitment.
        </p>
      </section>
    </div>
  );
}
