import type { Metadata } from "next";
import { Suspense } from "react";
import { RunRoute } from "@/components/practice/RunRoute";

export const metadata: Metadata = { title: "Practice session" };

export default function RunPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-24 text-center text-[13px] text-ink-500">Building your paper…</div>}>
      <RunRoute />
    </Suspense>
  );
}
