import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchClient } from "@/components/search/SearchClient";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search every chapter, encyclopedia concept, formula, book, simulation and roadmap in Physics Infinity.",
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1000px] px-4 py-12 text-[13px] text-ink-500 sm:px-6 lg:px-8">Loading search…</div>}>
      <SearchClient />
    </Suspense>
  );
}
