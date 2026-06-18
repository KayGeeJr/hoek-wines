import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { JOURNAL_POSTS } from "@/lib/data";
import { format, parseISO } from "date-fns";

export const metadata: Metadata = {
  title: "Journal",
  description: "Winemaker notes, harvest reports, and food pairing essays from Hoek Estate, Stellenbosch.",
};

export default function JournalPage() {
  const [featured, ...rest] = JOURNAL_POSTS;
  return (
    <div className="min-h-screen bg-paper pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="estate-label mb-4">Journal</p>
          <h1 className="font-serif text-display-xl text-wine text-balance max-w-xl">
            Notes from the cellar.
          </h1>
        </div>

        {/* Featured */}
        <Link href={`/journal/${featured.slug}`} className="group grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={featured.image} alt={featured.title} fill
              className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="estate-label mb-4">{featured.category} · {featured.readingMinutes} min read</p>
            <h2 className="font-serif text-display-md text-wine mb-3 group-hover:text-brass transition-colors duration-400 text-balance">
              {featured.title}
            </h2>
            <p className="font-serif italic text-xl text-muted mb-5">{featured.subtitle}</p>
            <p className="text-body-sm text-muted leading-relaxed mb-6 max-w-md">{featured.excerpt}</p>
            <div className="flex items-center gap-3 text-body-sm text-muted">
              <span>{featured.author}</span>
              <span className="text-ink/20">·</span>
              <span>{format(parseISO(featured.publishedAt), "d MMMM yyyy")}</span>
            </div>
          </div>
        </Link>

        <div className="rule mb-16" />

        {/* Rest */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {rest.map((post) => (
            <Link key={post.id} href={`/journal/${post.slug}`} className="group flex gap-6">
              <div className="relative w-28 h-28 flex-shrink-0 overflow-hidden">
                <Image src={post.image} alt={post.title} fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  sizes="112px" />
              </div>
              <div>
                <p className="estate-label mb-2">{post.category}</p>
                <h3 className="font-serif text-xl text-wine mb-2 group-hover:text-brass transition-colors duration-300 text-balance">
                  {post.title}
                </h3>
                <p className="text-body-sm text-muted leading-relaxed line-clamp-2">{post.excerpt}</p>
                <p className="text-micro text-muted mt-3 uppercase tracking-widest">
                  {format(parseISO(post.publishedAt), "d MMM yyyy")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
