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
  return <ChapterView ch={ch} initialStage={stage ? parseInt(stage, 10) : 1} />;
}
