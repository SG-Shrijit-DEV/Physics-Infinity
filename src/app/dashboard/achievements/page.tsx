import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/Primitives";
import { Achievements } from "@/components/dashboard/Achievements";

export const metadata: Metadata = {
  title: "Achievements & Ranks",
  description: "XP, levels, eight physics ranks, concept badges and daily streaks.",
};

export default function AchievementsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Gamification</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.4rem)] text-white">
        Ranks, badges and the streak that cannot be bought.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        Progress tracking exists to make the boring parts visible. None of it replaces solving problems — it just
        shows you that you did.
      </p>
      <div className="mt-9">
        <Achievements />
      </div>
    </div>
  );
}
