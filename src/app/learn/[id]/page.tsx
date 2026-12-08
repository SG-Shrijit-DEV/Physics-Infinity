import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CHAPTERS, chapter as getChapter } from "@/data/curriculum";
import { ChapterView } from "@/components/chapters/ChapterView";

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

export default async function ChapterPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ stage?: string }>;
}) {
  const { id } = await params;
  const { stage } = await searchParams;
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
    url: `https://physicsinfinity.app/learn/${ch.id}`,
    keywords: [...ch.tags, ...ch.exams].join(", "),
    teaches: ch.ideas,
    // Course-shaped fields, so a chapter is eligible for a course rich result.
    provider: { "@type": "Organization", name: "Physics Infinity", sameAs: "https://physicsinfinity.app" },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: `PT${ch.minutes}M`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ChapterView ch={ch} initialStage={stage ? parseInt(stage, 10) : 1} />
    </>
  );
}
