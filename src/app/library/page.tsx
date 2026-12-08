import type { Metadata } from "next";
import { LibraryBrowser } from "@/components/library/LibraryBrowser";
import { SectionLabel } from "@/components/ui/Primitives";
import { BOOKS } from "@/data/library";

export const metadata: Metadata = {
  title: "Free Library",
  description: "Every free, legally available physics book and past paper — NCERT, JEE archives, olympiad papers, Feynman Lectures, MIT OCW, OpenStax and NPTEL.",
};

export default function LibraryPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Library</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        {BOOKS.length} books and archives. All free, all legal.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        The official NCERT textbooks, JEE and olympiad past papers, MIT OpenCourseWare, the complete Feynman
        Lectures, OpenStax, NPTEL and classic problem collections. Nothing behind a login, nothing pirated.
      </p>
      <div className="mt-10">
        <LibraryBrowser />
      </div>
    </div>
  );
}
