import type { Metadata } from "next";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { SectionLabel } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your physics progress, chapter mastery, exam readiness, revision queue and mistake log.",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Your dashboard</SectionLabel>
      <Dashboard />
    </div>
  );
}
