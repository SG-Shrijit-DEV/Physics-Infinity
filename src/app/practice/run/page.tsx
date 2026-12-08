import type { Metadata } from "next";
import Link from "next/link";
import { Runner } from "@/components/practice/Runner";
import { buildFromParams } from "@/lib/sets";
import { STAGES } from "@/data/questions/stages";

export const metadata: Metadata = { title: "Practice session" };

export default async function RunPage({
  searchParams,
}: {
  searchParams: Promise<{ [k: string]: string | undefined }>;
}) {
  const p = await searchParams;
  const set = buildFromParams(p);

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
