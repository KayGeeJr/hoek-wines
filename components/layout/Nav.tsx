"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import CurrencyToggle from "@/components/ui/CurrencyToggle";

const links = [
  { href: "/wines",    label: "Wines" },
  { href: "/club",     label: "The Club" },
  { href: "/visit",    label: "Visit" },
  { href: "/estate",   label: "The Estate" },
  { href: "/journal",  label: "Journal" },
  { href: "/stockists",label: "Stockists" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const dark = pathname === "/" || pathname === "/estate";

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const bg = scrolled
    ? "bg-paper/95 backdrop-blur-sm border-b border-ink/8"
    : dark ? "bg-transparent" : "bg-paper/90 backdrop-blur-sm";

  const textColor = scrolled ? "text-ink" : dark ? "text-paper" : "text-ink";

  return (
    <>
      <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-700 py-5", bg)}>
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className={cn("font-serif text-xl tracking-widest transition-colors duration-500", textColor)}>
            Hoek<span className="text-brass">.</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    "text-label uppercase tracking-widest transition-colors duration-300",
                    pathname.startsWith(l.href)
                      ? "text-brass"
                      : scrolled ? "text-muted hover:text-ink" : dark ? "text-paper/60 hover:text-paper" : "text-muted hover:text-ink"
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5">
            <div className="hidden lg:block">
              <CurrencyToggle dark={!scrolled && dark} />
            </div>
            <Link
              href="/wines"
              className={cn(
                "hidden lg:inline-flex items-center gap-2 text-label uppercase tracking-widest transition-colors duration-300",
                scrolled || !dark ? "text-wine hover:text-brass" : "text-paper/70 hover:text-paper"
              )}
            >
              <ShoppingBag size={14} />
              Shop
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className={cn("lg:hidden p-1 transition-colors duration-300", textColor)}
              aria-label="Menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 bg-wine flex flex-col items-center justify-center gap-8"
          >
            {links.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                <Link href={l.href} className="font-serif text-4xl text-paper hover:text-brass transition-colors duration-300">
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-4">
              <Link href="/wines" className="btn-brass">Shop wines</Link>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}>
              <CurrencyToggle dark />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
