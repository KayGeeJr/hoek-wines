"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { TASTING_EXPERIENCES } from "@/lib/data";
import { cn, formatPrice } from "@/lib/utils";
import { useCurrency } from "@/lib/currency-context";
import { Clock, Users, Check, ChevronRight, ArrowLeft } from "lucide-react";

type BookStep = "select" | "date" | "details" | "confirm";

export default function VisitPage() {
  const { currency } = useCurrency();
  const [selected, setSelected] = useState(TASTING_EXPERIENCES[0]);
  const [bookStep, setBookStep] = useState<BookStep>("select");
  const [booked, setBooked] = useState(false);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (booked) {
    return (
      <div className="min-h-screen bg-paper pt-28 flex items-center justify-center px-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-md text-center">
          <div className="rule-brass mx-auto mb-8" />
          <p className="estate-label text-brass mb-4">Booking confirmed</p>
          <h2 className="font-serif text-display-lg text-wine mb-4 text-balance">
            We'll see you at the estate.
          </h2>
          <p className="text-body-sm text-muted leading-relaxed mb-8">
            A confirmation has been sent to {email}. If you need to change your booking, reply to that email or WhatsApp us.
          </p>
          <div className="space-y-3">
            <div className="border border-ink/10 p-4 text-body-sm text-left space-y-1">
              <p><span className="text-muted">Experience:</span> {selected.name}</p>
              <p><span className="text-muted">Date:</span> {date}</p>
              <p><span className="text-muted">Guests:</span> {guests}</p>
              <p><span className="text-muted">Total:</span> {formatPrice(selected.price * guests, currency)}</p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="estate-label mb-4">Visit the estate</p>
          <h1 className="font-serif text-display-xl text-wine mb-4 text-balance">
            Come and see<br />where it comes from.
          </h1>
          <p className="text-body-md text-muted leading-relaxed">
            Hoek Estate is open Wednesday to Sunday. Tastings by appointment — book below. The cellar door and farm shop are walk-in welcome.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Experience list */}
          <div className="lg:col-span-2 space-y-6">
            {TASTING_EXPERIENCES.map((exp) => (
              <motion.div
                key={exp.id}
                onClick={() => { setSelected(exp); setBookStep("select"); }}
                whileHover={{ x: 2 }}
                className={cn(
                  "border-l-2 pl-6 cursor-pointer transition-all duration-400 pb-6",
                  selected.id === exp.id ? "border-brass" : "border-ink/10 hover:border-wine/30"
                )}
              >
                <p className={cn("estate-label mb-2", selected.id === exp.id ? "text-brass" : "text-muted")}>
                  {exp.name}
                </p>
                <h2 className="font-serif text-2xl text-wine mb-2">{exp.tagline}</h2>
                <p className="text-body-sm text-muted leading-relaxed mb-4 max-w-lg">{exp.description}</p>

                <div className="flex flex-wrap gap-4 text-body-sm text-muted mb-4">
                  <span className="flex items-center gap-1.5"><Clock size={12} /> {exp.duration}</span>
                  <span className="flex items-center gap-1.5"><Users size={12} /> {exp.groupSize}</span>
                  <span className="font-serif text-wine">
                    {formatPrice(exp.price, currency)} <span className="font-sans text-muted text-xs">{exp.priceNote}</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {exp.includes.map((item) => (
                    <span key={item} className="flex items-center gap-1 text-micro text-muted border border-ink/8 px-2.5 py-1">
                      <Check size={10} className="text-vine" /> {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Booking panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 border border-ink/10 bg-paper-dark p-6">
              <p className="estate-label mb-1">Booking</p>
              <p className="font-serif text-xl text-wine mb-5">{selected.name}</p>

              <AnimatePresence mode="wait">
                {bookStep === "select" && (
                  <motion.div key="select" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <p className="text-body-sm text-muted mb-5">
                      {formatPrice(selected.price, currency)} {selected.priceNote}
                    </p>
                    <button onClick={() => setBookStep("date")} className="btn-wine w-full justify-center">
                      Book this experience <ChevronRight size={13} />
                    </button>
                  </motion.div>
                )}

                {bookStep === "date" && (
                  <motion.div key="date" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                    <div>
                      <label className="estate-label block mb-2">Preferred date</label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full bg-paper border border-ink/15 px-4 py-3 text-body-sm outline-none focus:border-brass transition-colors"
                      />
                    </div>
                    <div>
                      <label className="estate-label block mb-2">Guests</label>
                      <div className="flex items-center gap-3">
                        <button onClick={() => setGuests((g) => Math.max(1, g - 1))} className="w-9 h-9 border border-ink/15 flex items-center justify-center text-wine hover:border-wine transition-colors">−</button>
                        <span className="font-serif text-xl text-wine w-8 text-center">{guests}</span>
                        <button onClick={() => setGuests((g) => g + 1)} className="w-9 h-9 border border-ink/15 flex items-center justify-center text-wine hover:border-wine transition-colors">+</button>
                      </div>
                    </div>
                    <p className="text-body-sm text-muted border-t border-ink/8 pt-3">
                      Total: <span className="text-wine font-serif">{formatPrice(selected.price * guests, currency)}</span>
                    </p>
                    <button
                      onClick={() => date && setBookStep("details")}
                      disabled={!date}
                      className={cn("btn-wine w-full justify-center", !date && "opacity-40 cursor-not-allowed")}
                    >
                      Continue
                    </button>
                    <button onClick={() => setBookStep("select")} className="text-muted text-label uppercase tracking-widest w-full text-center py-1 hover:text-wine transition-colors">
                      ← Back
                    </button>
                  </motion.div>
                )}

                {bookStep === "details" && (
                  <motion.form key="details" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                    onSubmit={(e) => { e.preventDefault(); setBookStep("confirm"); }} className="space-y-4"
                  >
                    <div>
                      <label className="estate-label block mb-2">Name</label>
                      <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name"
                        className="w-full bg-paper border border-ink/15 px-4 py-3 text-body-sm outline-none focus:border-brass transition-colors" />
                    </div>
                    <div>
                      <label className="estate-label block mb-2">Email</label>
                      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com"
                        className="w-full bg-paper border border-ink/15 px-4 py-3 text-body-sm outline-none focus:border-brass transition-colors" />
                    </div>
                    <button type="submit" className="btn-wine w-full justify-center">Review booking</button>
                    <button type="button" onClick={() => setBookStep("date")} className="text-muted text-label uppercase tracking-widest w-full text-center py-1 hover:text-wine transition-colors">
                      ← Back
                    </button>
                  </motion.form>
                )}

                {bookStep === "confirm" && (
                  <motion.div key="confirm" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                    {[
                      ["Experience", selected.name],
                      ["Date", date],
                      ["Guests", String(guests)],
                      ["Name", name],
                      ["Total", formatPrice(selected.price * guests, currency)],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between text-body-sm border-b border-ink/6 pb-2">
                        <span className="text-muted">{k}</span>
                        <span className="text-ink">{v}</span>
                      </div>
                    ))}
                    <button onClick={() => setBooked(true)} className="btn-wine w-full justify-center mt-2">
                      Confirm booking
                    </button>
                    <button onClick={() => setBookStep("details")} className="text-muted text-label uppercase tracking-widest w-full text-center py-1 hover:text-wine transition-colors">
                      ← Edit
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
