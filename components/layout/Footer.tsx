import Link from "next/link";
import EstateWidget from "./EstateWidget";
import { Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Upper */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-20 border-b border-paper/8">
          <div className="md:col-span-2">
            <p className="font-serif text-3xl text-paper mb-3">
              Hoek<span className="text-brass">.</span>
            </p>
            <p className="estate-label text-brass mb-4">Est. 1892 · Stellenbosch</p>
            <p className="text-body-sm leading-relaxed text-paper/40 max-w-xs mb-8">
              Fourth-generation family estate on the slopes of the Simonsberg. Twelve wines. Three ranges. One purpose.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://instagram.com/hoekwines" aria-label="Instagram" className="text-paper/30 hover:text-paper transition-colors duration-300">
                <Instagram size={16} />
              </a>
              <a href="mailto:cellar@hoekwines.co.za" aria-label="Email" className="text-paper/30 hover:text-paper transition-colors duration-300">
                <Mail size={16} />
              </a>
              <a href="tel:+27218884444" aria-label="Phone" className="text-paper/30 hover:text-paper transition-colors duration-300">
                <Phone size={16} />
              </a>
            </div>
          </div>

          <div>
            <p className="estate-label text-brass/60 mb-5">Navigate</p>
            <ul className="space-y-3">
              {[
                ["/wines", "Shop Wines"],
                ["/club", "Wine Club"],
                ["/visit", "Visit & Tastings"],
                ["/estate", "The Estate"],
                ["/journal", "Journal"],
                ["/stockists", "Stockists"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-body-sm hover:text-paper transition-colors duration-300">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="estate-label text-brass/60 mb-5">Visit</p>
            <address className="not-italic text-body-sm space-y-2 mb-6">
              <p>Hoekplaas Farm</p>
              <p>R44, Stellenbosch</p>
              <p>Western Cape, 7600</p>
              <p className="mt-4 text-paper/30">Wed–Sun: 10:00–17:00</p>
              <p className="text-paper/30">Tastings by appointment</p>
            </address>
            <a href="https://wa.me/27821234567" className="text-body-sm hover:text-paper transition-colors duration-300">
              WhatsApp trade enquiries →
            </a>
          </div>
        </div>

        {/* Lower */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <EstateWidget />
          <div className="flex flex-wrap gap-4 text-micro uppercase tracking-widest text-paper/20">
            <span>© {new Date().getFullYear()} Hoek Wines (Pty) Ltd</span>
            <Link href="/privacy" className="hover:text-paper/40 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-paper/40 transition-colors">Terms</Link>
          </div>
          <p className="text-micro text-paper/15 uppercase tracking-widest text-center">
            Not for sale to persons under 18. Wine of Origin Stellenbosch. Enjoy responsibly.
          </p>
        </div>
      </div>
    </footer>
  );
}
