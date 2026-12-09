"use client";

import { useState } from "react";
import { Play, ExternalLink } from "lucide-react";
import type { ChapterVideo } from "@/data/curriculum/types";
import { Chip } from "@/components/ui/Primitives";
import { useLearner } from "@/components/providers/LearnerProvider";
import { addXp } from "@/lib/state";
import { cn } from "@/lib/cn";

const KIND_TONE = { beginner: "gluon", jee: "plasma", olympiad: "tachyon", university: "quark" } as const;
const KIND_LABEL = { beginner: "Beginner", jee: "JEE", olympiad: "Olympiad", university: "University" };

export function VideoCard({ v, chapterId, index }: { v: ChapterVideo; chapterId: string; index: number }) {
  const [playing, setPlaying] = useState(false);
  const { update, state } = useLearner();
  const seen = state.videosSeen.includes(v.id);

  function play() {
    setPlaying(true);
    if (!seen) {
      update((s) => {
        s.videosSeen.push(v.id);
        const p = (s.chapters[chapterId] ??= { stagesDone: [], videoWatched: 0, confidence: 0 });
        p.videoWatched = Math.min(4, p.videoWatched + 1);
        addXp(s, 15);
      });
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/8 bg-white/[0.025] transition-colors hover:border-white/15">
      <div className="relative aspect-video w-full overflow-hidden bg-ink-900">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full"
          />
        ) : (
          <button onClick={play} className="group relative h-full w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
              alt={`${v.title} — ${v.channel}`}
              loading="lazy"
              className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition-transform group-hover:scale-110">
              <Play className="ml-0.5 h-4 w-4 fill-white text-white" />
            </span>
            {v.length && (
              <span className="absolute bottom-2 right-2 rounded border border-white/15 bg-ink-950/85 px-1.5 py-0.5 font-mono text-[10px] text-ink-200">
                {v.length}
              </span>
            )}
          </button>
        )}
      </div>
      <div className="p-3.5">
        <div className="flex items-center gap-1.5">
          <Chip tone={KIND_TONE[v.kind]}>{KIND_LABEL[v.kind]}</Chip>
          <span className="font-mono text-[10px] text-ink-500">#{String(index + 1).padStart(2, "0")}</span>
          {seen && <span className="ml-auto text-[10px] text-gluon-400">watched</span>}
        </div>
        <h3 className="mt-2 line-clamp-2 text-[12.5px] font-medium leading-snug text-ink-100">{v.title}</h3>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="truncate text-[11px] text-ink-500">{v.channel}</span>
          <a
            href={`https://www.youtube.com/watch?v=${v.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("shrink-0 text-ink-500 transition-colors hover:text-ink-200")}
            aria-label="Open on YouTube"
          >
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
