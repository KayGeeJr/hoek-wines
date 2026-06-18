import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WINES, JOURNAL_POSTS, CLUB_TIERS } from "@/lib/data";
import WineCard from "@/components/wines/WineCard";
import { CURRENCIES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Hoek Wines — Stellenbosch Estate",
};

export default function HomePage() {
  const featuredWines = WINES.filter((w) => w.range !== "entry").slice(0, 3);
  const latestPost = JOURNAL_POSTS[0];

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[100dvh] bg-wine flex items-end overflow-hidden">
        {/* Editorial image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85"
            alt="Hoek Estate vineyards at dawn"
            fill
            className="object-cover opacity-40"
            priority
            sizes="100vw"
          />
          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-wine via-wine/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <div className="max-w-3xl">
            <p className="estate-label text-brass mb-8">Est. 1892 · Stellenbosch</p>
            <h1 className="font-serif text-display-2xl text-paper mb-6 text-balance leading-[1.02]">
              Four generations.<br />
              One terroir.
            </h1>
            <p className="text-body-lg text-paper/60 max-w-lg mb-12 leading-relaxed">
              Hoek Wines is a family estate on the Simonsberg foothills, making wines that reflect granite soils and the quiet patience of old vines.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/wines" className="btn-wine">Shop wines</Link>
              <Link href="/visit" className="btn-ghost-wine border-paper/30 text-paper/70 hover:border-brass hover:text-brass">
                Visit the estate
              </Link>
              <Link href="/club" className="btn-ghost-wine border-paper/30 text-paper/70 hover:border-brass hover:text-brass">
                Join the club
              </Link>
            </div>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-8 right-6 flex flex-col items-center gap-2">
            <div className="w-px h-16 bg-paper/20" />
            <p className="estate-label text-paper/30 rotate-90 origin-center mt-4">Scroll</p>
          </div>
        </div>
      </section>

      {/* ── Intro quote ──────────────────────────────────────────────────────── */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="rule-brass mx-auto mb-10" />
          <blockquote className="font-serif text-display-md text-wine italic leading-relaxed text-balance">
            "We do not chase scores. We plant vines in difficult places and give them the time they deserve."
          </blockquote>
          <p className="estate-label text-muted mt-8">Hannes van der Hoek — Fourth generation</p>
        </div>
      </section>

      {/* ── Featured wines ───────────────────────────────────────────────────── */}
      <section className="py-section px-6 bg-paper-dark">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-6 mb-16">
            <div>
              <p className="estate-label mb-4">Selected wines</p>
              <h2 className="font-serif text-display-lg text-wine text-balance">
                From the cellar.
              </h2>
            </div>
            <Link href="/wines" className="hidden md:flex items-center gap-2 text-label uppercase tracking-widest text-muted hover:text-wine transition-colors duration-300">
              Full range <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredWines.map((wine) => (
              <WineCard key={wine.id} wine={wine} />
            ))}
          </div>

          <div className="mt-10 flex justify-center md:hidden">
            <Link href="/wines" className="btn-ghost-wine">Explore all wines</Link>
          </div>
        </div>
      </section>

      {/* ── Estate editorial ─────────────────────────────────────────────────── */}
      <section className="py-section px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85"
                alt="Weathered hands holding old vine stems"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Paper overlay for archival feel */}
              <div className="absolute inset-0 bg-paper/10 mix-blend-multiply" />
            </div>

            <div className="lg:pl-8">
              <p className="estate-label mb-6">The estate</p>
              <h2 className="font-serif text-display-lg text-wine mb-8 text-balance">
                A farm, first.
              </h2>
              <div className="space-y-5 text-body-md text-ink/70 leading-relaxed">
                <p>
                  The Hoek family has farmed this land since 1892. Four generations of planting, waiting, harvesting, and replanting — with each generation inheriting not just the vines but an obligation to the soils.
                </p>
                <p>
                  Today the estate covers 42 hectares of working vineyard, from 400 to 800 metres elevation. The soils shift between decomposed granite on the high blocks and clay-rich alluvial deposits on the valley floor. Neither is better. Both are necessary.
                </p>
              </div>
              <div className="rule-brass my-8" />
              <Link href="/estate" className="flex items-center gap-2 text-label uppercase tracking-widest text-wine hover:text-brass transition-colors duration-300">
                Read the full story <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Club teaser ──────────────────────────────────────────────────────── */}
      <section className="py-section bg-wine px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="estate-label text-brass mb-6">The Hoek Club</p>
          <h2 className="font-serif text-display-xl text-paper mb-6 text-balance">
            Quarterly wine.<br />
            Member allocation.<br />
            The cellar before anyone else.
          </h2>
          <p className="text-body-lg text-paper/50 max-w-lg mx-auto mb-12">
            Three tiers. From three bottles a quarter to a full case with single-vineyard access. Pause, skip, or cancel at any time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/club" className="btn-brass">Join the club</Link>
            <Link href="/club" className="btn-ghost-wine border-paper/20 text-paper/50 hover:border-brass hover:text-brass">
              From R795/quarter
            </Link>
          </div>
        </div>
      </section>

      {/* ── Journal teaser ───────────────────────────────────────────────────── */}
      <section className="py-section px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-6 mb-16">
            <div>
              <p className="estate-label mb-4">Journal</p>
              <h2 className="font-serif text-display-lg text-wine text-balance">
                From the winemaker.
              </h2>
            </div>
            <Link href="/journal" className="hidden md:flex items-center gap-2 text-label uppercase tracking-widest text-muted hover:text-wine transition-colors duration-300">
              All notes <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_POSTS.map((post) => (
              <Link key={post.id} href={`/journal/${post.slug}`} className="group">
                <div className="relative aspect-[4/3] overflow-hidden mb-5">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <p className="estate-label mb-2">{post.category}</p>
                <h3 className="font-serif text-xl text-wine mb-2 group-hover:text-brass transition-colors duration-300 text-balance">
                  {post.title}
                </h3>
                <p className="text-body-sm text-muted leading-relaxed line-clamp-2">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Visit teaser ─────────────────────────────────────────────────────── */}
      <section className="py-section px-6 bg-paper-dark">
        <div className="max-w-4xl mx-auto text-center">
          <p className="estate-label mb-6">Visit the estate</p>
          <h2 className="font-serif text-display-xl text-wine mb-6 text-balance">
            Come on a Wednesday.<br />Stay for the afternoon.
          </h2>
          <p className="text-body-lg text-ink/60 max-w-md mx-auto mb-10">
            Tastings, cellar tours, vineyard picnics, and a private chef's table for those who want to go deeper.
          </p>
          <Link href="/visit" className="btn-wine">Book an experience</Link>
        </div>
      </section>
    </>
  );
}
