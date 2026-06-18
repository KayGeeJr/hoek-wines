import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "The Estate",
  description: "Fourth-generation family wine estate on the Simonsberg foothills. Forty-two hectares of granite and patience.",
};

export default function EstatePage() {
  return (
    <div className="min-h-screen bg-paper">
      {/* Dark editorial hero */}
      <section className="relative h-[85vh] bg-ink flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85"
            alt="Hoek Estate at dawn"
            fill className="object-cover opacity-50"
            priority sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <p className="estate-label text-brass mb-4">Stellenbosch · Est. 1892</p>
          <h1 className="font-serif text-display-2xl text-paper text-balance max-w-2xl leading-[1.02]">
            A farm that<br />became a legend.
          </h1>
        </div>
      </section>

      {/* Opening essay */}
      <section className="py-section px-6">
        <div className="max-w-3xl mx-auto">
          <p className="font-serif text-body-lg text-ink/70 leading-[1.9] drop-cap">
            In 1892, Pieter Jacobus van der Hoek planted the first vines on a granite ridge above the Eerste River. He was thirty-one years old, newly married, and had arrived from the Eastern Cape with a single ox-wagon and a conviction that the south-facing slopes of the Simonsberg were the finest wine land in the colony. Nobody agreed with him. He planted anyway.
          </p>
          <p className="font-serif text-body-lg text-ink/70 leading-[1.9] mt-6">
            Four generations later, the estate covers 42 hectares of working vineyard across a 400-metre elevation range. The soils shift between decomposed granite on the high blocks — the source of the mineral precision in the single-vineyard wines — and the clay-rich alluvial deposits on the valley floor, where the estate range is grown.
          </p>
        </div>
      </section>

      {/* Image */}
      <section className="px-6 mb-section">
        <div className="max-w-5xl mx-auto">
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85"
              alt="Old Chenin vines on the Klipkop block"
              fill className="object-cover"
              sizes="(max-width: 1024px) 100vw, 80vw"
            />
          </div>
          <p className="text-micro text-muted uppercase tracking-widest text-center mt-4">
            Klipkop block — 45-year-old Chenin Blanc bush vines, 700m elevation
          </p>
        </div>
      </section>

      {/* Winemaker section */}
      <section className="py-section px-6 bg-paper-dark">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=85"
              alt="Hannes van der Hoek in the cellar"
              fill className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="lg:pl-8">
            <p className="estate-label mb-6">The winemaker</p>
            <h2 className="font-serif text-display-lg text-wine mb-8 text-balance">
              Hannes van der Hoek.
            </h2>
            <div className="space-y-5 text-body-md text-ink/70 leading-relaxed">
              <p>
                Hannes studied oenology at Elsenburg and completed his harvest internships at Domaine Leflaive in Burgundy and Giacomo Conterno in Piedmont — estates whose philosophies of minimal intervention and patient ageing are visible in every bottle he now makes.
              </p>
              <p>
                He returned to Hoek in 2009 and immediately replanted two blocks to Syrah. His father thought he was making a mistake. The 2015 Bergpad Syrah was rated 96/100 by Tim Atkin. He makes twelve wines and has no intention of making a thirteenth.
              </p>
              <p className="pull-quote border-l-2 border-brass pl-6 text-wine">
                "Restraint is not the absence of ambition. It is the discipline to not get in the way of what the terroir wants to say."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Terroir section */}
      <section className="py-section px-6">
        <div className="max-w-3xl mx-auto">
          <p className="estate-label mb-6">The terroir</p>
          <h2 className="font-serif text-display-md text-wine mb-8 text-balance">
            Granite, clay, and the Simonsberg wind.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-body-sm text-muted">
            {[
              {
                label: "High blocks (600–800m)",
                text: "Decomposed granite. Low vigour, small berries, extreme concentration. Home to the single-vineyard range. The vines struggle, which is precisely the point.",
              },
              {
                label: "Mid-slope (400–600m)",
                text: "Granite over clay. Moderate yields. The signature range comes from here — enough structure for ageing, enough fruit for pleasure in youth.",
              },
              {
                label: "Valley floor (380–400m)",
                text: "Alluvial clay. Higher water retention, more generous yields. The estate range — designed to be enjoyed now, not saved. Well-priced and honest.",
              },
            ].map((item) => (
              <div key={item.label}>
                <p className="estate-label mb-3">{item.label}</p>
                <p className="leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conservation */}
      <section className="py-section px-6 bg-vine/5 border-y border-vine/10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="estate-label text-vine mb-4">Conservation</p>
          <h2 className="font-serif text-display-md text-wine mb-6 text-balance">
            Eight hectares will never be planted.
          </h2>
          <p className="text-body-md text-muted leading-relaxed mb-8">
            In 2015, the van der Hoek family entered a conservation covenant with the Cape Floral Kingdom programme, protecting eight hectares of indigenous fynbos and six species of Proteaceae found nowhere else in the valley. These hectares are not sacrificed for conservation — they are the reason the Klipkop wines taste the way they do. Biodiversity is not separate from viticulture here. It is the system.
          </p>
          <Link href="/journal" className="flex items-center gap-2 justify-center text-label uppercase tracking-widest text-vine hover:text-brass transition-colors duration-300">
            Read more in the journal <ArrowRight size={13} />
          </Link>
        </div>
      </section>
    </div>
  );
}
