"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AgeGate() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const passed = sessionStorage.getItem("hoek-age-verified");
    if (!passed) setShow(true);
  }, []);

  function admit() {
    sessionStorage.setItem("hoek-age-verified", "1");
    setShow(false);
  }

  function decline() {
    window.location.href = "https://www.drinkaware.co.za";
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="fixed inset-0 z-[200] bg-wine flex items-center justify-center px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Age verification"
        >
          <div className="max-w-md w-full text-center">
            {/* Monogram */}
            <p className="font-serif text-7xl text-paper/20 mb-10 tracking-widest select-none">H</p>

            <div className="rule-brass mx-auto mb-8" />

            <p className="estate-label text-brass mb-6">Age verification</p>
            <h1 className="font-serif text-display-lg text-paper mb-4 text-balance">
              Welcome to<br />Hoek Wines
            </h1>
            <p className="text-body-sm text-paper/50 leading-relaxed mb-10">
              This website contains information about alcohol. You must be 18 years of age or older to enter. By entering, you confirm you are of legal drinking age in your country of residence.
            </p>

            <div className="flex flex-col gap-3">
              <button onClick={admit} className="btn-wine w-full justify-center py-4">
                I am 18 or older — Enter
              </button>
              <button onClick={decline} className="text-paper/30 text-label uppercase tracking-widest hover:text-paper/60 transition-colors duration-300 py-2">
                I am under 18 — Exit
              </button>
            </div>

            <p className="text-micro text-paper/20 mt-8 uppercase tracking-widest">
              Not for sale to persons under the age of 18. Drink responsibly.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
