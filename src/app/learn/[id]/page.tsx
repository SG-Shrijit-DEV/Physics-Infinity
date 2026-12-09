import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CHAPTERS, chapter as getChapter } from "@/data/curriculum";
import { ChapterRoute } from "@/components/chapters/ChapterRoute";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://sg-shrijit-dev.github.io/Physics-Infinity";

export function generateStaticParams() {
  return CHAPTERS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const ch = getChapter(id);
  if (!ch) return { title: "Chapter not found" };
  return {
    title: ch.title,
    description: `${ch.blurb} Learn ${ch.title} from fundamentals to JEE Advanced and olympiad level.`,
    alternates: { canonical: `/learn/${ch.id}` },
  };
}

export default async function ChapterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ch = getChapter(id);
  if (!ch) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LearningResource", "Course"],
    name: ch.title,
    description: ch.blurb,
    educationalLevel: ch.classTag,
    learningResourceType: "12-stage chapter ladder",
    inLanguage: "en",
    isAccessibleForFree: true,
    timeRequired: `PT${ch.minutes}M`,
    url: `${SITE}/learn/${ch.id}`,
    keywords: [...ch.tags, ...ch.exams].join(", "),
    teaches: ch.ideas,
    // Course-shaped fields, so a chapter is eligible for a course rich result.
    provider: { "@type": "Organization", name: "Physics Infinity", sameAs: SITE },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: `PT${ch.minutes}M`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-24 text-center text-[13px] text-ink-500">Opening the ladder…</div>}>
        <ChapterRoute ch={ch} />
      </Suspense>
    </>
  );
}
