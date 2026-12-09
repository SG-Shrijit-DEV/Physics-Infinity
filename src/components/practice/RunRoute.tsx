"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Runner } from "./Runner";
import { buildFromParams } from "@/lib/sets";
import { STAGES } from "@/data/questions/stages";

/**
 * Builds the paper in the browser from the query string.
 *
 * The question engine is deterministic and entirely local, so a static export can
 * generate any set on the device — the URL stays shareable (`?chapter=&stage=&n=&seed=`)
 * and works offline once the app has been opened.
 */
export function RunRoute() {
  const params = useSearchParams();
  const flat = Object.fromEntries(params.entries());
  const set = buildFromParams(flat);

  if (!set.questions.length) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="display text-3xl text-white">No questions in this configuration</h1>
        <p className="mt-3 text-sm text-ink-400">
          That combination of chapter and stage does not have generated problems yet. Try another stage or chapter.
        </p>
        <Link href="/practice" className="mt-8 inline-flex rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-ink-950">
          Back to the builder
        </Link>
      </div>
    );
  }

  return (
    <Runner
      title={set.title}
      subtitle={`Stage ${set.stage} · ${STAGES[set.stage - 1].name}`}
      questions={set.questions}
      backHref={set.chapterIds.length === 1 ? `/learn/${set.chapterIds[0]}` : "/practice"}
      backLabel={set.chapterIds.length === 1 ? "Back to chapter" : "Back to builder"}
      chapterId={set.chapterIds.length === 1 ? set.chapterIds[0] : undefined}
      stage={set.stage}
      timed={set.timed}
      limitMinutes={set.limitMinutes}
      note={set.note}
    />
  );
}
