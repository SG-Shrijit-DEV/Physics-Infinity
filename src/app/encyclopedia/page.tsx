import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookMarked } from "lucide-react";
import { ENTRIES, CATEGORIES } from "@/data/encyclopedia";
import { chapter as getChapter } from "@/data/curriculum";
import { SectionLabel, Card, Chip } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Physics Encyclopedia",
  description: "The deep ideas behind the chapters: Noether's theorem, entropy, four-vectors, tensors, Maxwell's equations and more.",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function EncyclopediaPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Encyclopedia</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        The ideas under the ideas.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        {ENTRIES.length} entries on the concepts that unify the syllabus — symmetry, entropy, four-vectors,
        wave functions and the field equations. Each one connects back to the chapters where it appears.
      </p>

      <div className="mt-8 flex flex-wrap gap-1.5">
        {CATEGORIES.map((c) => (
          <a key={c} href={`#cat-${slug(c)}`}>
            <Chip tone="neutral">
              {c} <span className="ml-1 font-mono text-[9px] text-ink-600">{ENTRIES.filter((e) => e.category === c).length}</span>
            </Chip>
          </a>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 border-y border-white/[0.06] py-3">
        {ENTRIES.map((e) => (
          <a key={e.id} href={`#${e.id}`} className="text-[11.5px] text-ink-400 transition-colors hover:text-plasma-300">
            {e.term}
          </a>
        ))}
      </div>

      <div className="mt-8 space-y-10">
        {CATEGORIES.map((cat) => (
          <section key={cat} id={`cat-${slug(cat)}`} className="scroll-mt-24">
            <div className="mb-3 flex items-center gap-3">
              <BookMarked className="h-3.5 w-3.5 text-ink-500" />
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-200">{cat}</h2>
              <span className="font-mono text-[10px] text-ink-600">{ENTRIES.filter((e) => e.category === cat).length}</span>
            </div>
            <div className="grid gap-3 lg:grid-cols-2">
              {ENTRIES.filter((e) => e.category === cat).map((e) => (
                <Card key={e.id} id={e.id} className="scroll-mt-24 p-6">
                  <h3 className="display text-xl text-white">{e.term}</h3>
                  <p className="mt-2 text-[12.5px] font-medium leading-relaxed text-plasma-200/90">{e.short}</p>
                  <div className="mt-3 space-y-2.5">
                    {e.body.map((p, i) => (
                      <p key={i} className="text-[12px] leading-relaxed text-ink-400">{p}</p>
                    ))}
                  </div>
                  {e.related.length > 0 && (
                    <div className="mt-4 text-[10.5px] text-ink-500">
                      See also{" "}
                      {e.related.map((r, i) => {
                        const rl = ENTRIES.find((x) => x.id === r);
                        if (!rl) return null;
                        return (
                          <span key={r}>
                            {i > 0 && ", "}
                            <a href={`#${r}`} className="text-ink-300 underline decoration-white/20 underline-offset-2 hover:text-plasma-300">{rl.term}</a>
                          </span>
                        );
                      })}
                    </div>
                  )}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-white/[0.06] pt-3">
                    {e.chapterIds.map((id) => {
                      const ch = getChapter(id);
                      return ch ? (
                        <Link key={id} href={`/learn/${id}?stage=3`} className="inline-flex items-center gap-1 rounded-full border border-white/8 bg-white/[0.03] px-2 py-0.5 text-[10px] text-ink-300 hover:border-white/25 hover:text-white">
                          {ch.title} <ArrowRight className="h-2 w-2" />
                        </Link>
                      ) : null;
                    })}
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
