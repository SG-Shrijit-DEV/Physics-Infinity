"use client";

import { useSearchParams } from "next/navigation";
import { ChapterView } from "./ChapterView";
import type { Chapter } from "@/data/curriculum/types";

/**
 * Reads `?stage=` on the client.
 *
 * The static export has no server to parse a query string, so URL state is read
 * here instead. On a Node deployment nothing changes: the first paint is stage 1
 * and the parameter is applied immediately after hydration.
 */
export function ChapterRoute({ ch }: { ch: Chapter }) {
  const params = useSearchParams();
  const raw = Number(params.get("stage"));
  const stage = Number.isFinite(raw) && raw >= 1 && raw <= 12 ? Math.round(raw) : 1;
  return <ChapterView ch={ch} initialStage={stage} />;
}
