import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, BookOpen, Download, ShieldCheck } from "lucide-react";
import { BOOKS, book } from "@/data/library";
import { CHAPTERS } from "@/data/curriculum";
import { Chip, SectionLabel } from "@/components/ui/Primitives";

export function generateStaticParams() {
  return BOOKS.map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const b = book(id);
  if (!b) return { title: "Book" };
  return { title: b.title, description: b.blurb, alternates: { canonical: `/library/${b.id}` } };
}

export default async function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = book(id);
  if (!b) notFound();

  const related = CHAPTERS.filter((c) =>
    b.tags.some((t) => (c.title + " " + c.tags.join(" ")).toLowerCase().includes(t.toLowerCase())),
  ).slice(0, 8);

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/library" className="inline-flex items-center gap-1.5 text-[12px] text-ink-400 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> Library
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <SectionLabel>{b.category}</SectionLabel>
          <h1 className="display mt-4 text-[clamp(1.9rem,4vw,2.9rem)] text-white">{b.title}</h1>
          <p className="mt-2 text-[14px] text-ink-400">{b.author}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            <Chip tone="plasma">{b.level}</Chip>
            {b.pdf ? <Chip tone="gluon"><Download className="h-2.5 w-2.5" /> direct PDF</Chip> : <Chip tone="neutral">website</Chip>}
            <Chip tone="neutral">{b.source}</Chip>
            {b.year && <Chip tone="neutral">{b.year}</Chip>}
          </div>

          <p className="mt-6 text-[14.5px] leading-relaxed text-ink-200">{b.blurb}</p>

          {b.why && (
            <div className="mt-6 rounded-2xl border border-plasma-500/15 bg-plasma-500/[0.05] px-4 py-3.5">
              <div className="text-[10px] font-medium uppercase tracking-[0.14em] text-plasma-300">When to open this</div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-200">{b.why}</p>
            </div>
          )}

          {b.chapters && (
            <div className="mt-7">
              <div className="eyebrow">Contents</div>
              <ul className="mt-3 space-y-1.5">
                {b.chapters.map((c) => (
                  <li key={c} className="flex gap-2 text-[13px] text-ink-200">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-plasma-400" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-9">
              <div className="eyebrow">Study this alongside</div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {related.map((c) => (
                  <Link key={c.id} href={`/learn/${c.id}`} className="rounded-xl border border-white/8 bg-white/[0.025] px-3.5 py-2.5 transition-colors hover:border-white/20">
                    <div className="text-[12.5px] text-ink-100">{c.title}</div>
                    <div className="text-[10.5px] text-ink-500">{c.ideas[0]?.slice(0, 60)}…</div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-3">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-5">
            <BookOpen className="h-6 w-6 text-ink-300" />
            <a
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-white text-[13px] font-semibold text-ink-950"
            >
              {b.pdf ? "Open PDF" : "Open resource"} <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <div className="mt-3 flex items-start gap-2 text-[10.5px] leading-relaxed text-ink-500">
              <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-gluon-400" />
              Hosted by {b.source}. We never mirror copyrighted files.
            </div>
          </div>

          <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
            <div className="eyebrow">Best used for</div>
            <div className="mt-2 flex flex-wrap gap-1">
              {b.tags.map((t) => (
                <Chip key={t} tone="neutral">{t}</Chip>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
