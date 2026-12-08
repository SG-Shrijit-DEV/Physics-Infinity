"use client";

import { useEffect, useState } from "react";
import { NotebookPen, Check, Trash2, Download } from "lucide-react";
import { useLearner } from "@/components/providers/LearnerProvider";
import { cn } from "@/lib/cn";
import { addXp } from "@/lib/state";

const PROMPTS = [
  "In one sentence, what is this chapter actually about?",
  "Which formula did you have to look up twice?",
  "What did you get wrong, and why?",
  "Where would this appear in a real device?",
];

export function ChapterNotes({ chapterId, title }: { chapterId: string; title: string }) {
  const { state, update } = useLearner();
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setText(state.notes[chapterId] ?? "");
    setLoaded(true);
    // only initialise once per chapter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId]);

  function save() {
    update((s) => {
      if (text.trim()) s.notes[chapterId] = text;
      else delete s.notes[chapterId];
      if (text.trim()) addXp(s, 5);
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  function download() {
    const blob = new Blob([`# ${title}\n\n${text}\n`], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${chapterId}-notes.md`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const chars = text.length;

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.022] p-5">
      <div className="flex items-center gap-2">
        <NotebookPen className="h-3.5 w-3.5 text-photon-300" />
        <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Your notes</h2>
        <span className="ml-auto font-mono text-[9.5px] text-ink-600">{chars} chars · saved locally</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1">
        {PROMPTS.map((p) => (
          <button
            key={p}
            onClick={() => setText((t) => (t ? t + "\n\n" : "") + p + "\n")}
            className="rounded-full border border-white/[0.07] px-2 py-0.5 text-[9.5px] text-ink-500 transition-colors hover:border-white/20 hover:text-ink-200"
          >
            + {p.slice(0, 34)}…
          </button>
        ))}
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={save}
        rows={6}
        placeholder={loaded ? "Rewrite the derivation from memory. If you cannot, you did not learn it." : ""}
        className="mt-3 w-full resize-y rounded-xl border border-white/10 bg-black/25 px-3.5 py-3 text-[12.5px] leading-relaxed text-ink-100 placeholder:text-ink-600 focus:border-white/25 focus:outline-none"
      />

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button
          onClick={save}
          className={cn(
            "inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[11px] font-medium transition-colors",
            saved ? "bg-gluon-400/15 text-gluon-300" : "bg-white text-ink-950 hover:bg-plasma-100",
          )}
        >
          <Check className="h-3 w-3" /> {saved ? "Saved" : "Save notes"}
        </button>
        <button
          onClick={() => { setText(""); update((s) => { delete s.notes[chapterId]; }); }}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/10 px-3 text-[11px] text-ink-400 hover:border-tachyon-400/30 hover:text-tachyon-400"
        >
          <Trash2 className="h-3 w-3" /> Clear
        </button>
        <button
          onClick={download}
          disabled={!text.trim()}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/10 px-3 text-[11px] text-ink-400 hover:border-white/25 hover:text-ink-200 disabled:opacity-40"
        >
          <Download className="h-3 w-3" /> .md
        </button>
      </div>
    </div>
  );
}
