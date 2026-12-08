"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, Mic, MicOff, Volume2, VolumeX, ShieldQuestion } from "lucide-react";
import { coach, openingLine, COACH_RULES, type CoachTurn } from "@/lib/coach";
import { Tex } from "@/components/ui/Tex";
import { cn } from "@/lib/cn";

interface Msg extends CoachTurn {
  id: number;
  from: "coach" | "you";
  at: number;
}

export function TutorConsole() {
  // The console opens with a coach question, derived once so the first paint is
  // already populated instead of being filled in from an effect.
  const [msgs, setMsgs] = useState<Msg[]>(() => [{ ...openingLine(), id: 0, from: "coach", at: 0 }]);
  const [input, setInput] = useState("");
  const [turn, setTurn] = useState(0);
  const [speak, setSpeak] = useState(false);
  const [listening, setListening] = useState(false);
  // Capability detection is derived on the client instead of parked in an effect.
  const [voiceOk] = useState(() => typeof window !== "undefined" && "speechSynthesis" in window);
  const recRef = useRef<{ stop: () => void } | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const idRef = useRef(1);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs]);

  function say(text: string) {
    if (!speak || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[=∮∫]/g, " "));
    u.rate = 0.98;
    u.pitch = 1;
    window.speechSynthesis.speak(u);
  }

  function send(text?: string) {
    const body = (text ?? input).trim();
    if (!body) return;
    const reply = coach(body, turn);
    setMsgs((m) => [
      ...m,
      { id: idRef.current++, from: "you", at: Date.now(), chapterTitle: "", move: { kind: "scope", text: body } },
      { ...reply, id: idRef.current++, from: "coach", at: Date.now() },
    ]);
    setInput("");
    setTurn((t) => t + 1);
    say(reply.move.text);
  }

  function toggleMic() {
    if (listening) {
      recRef.current?.stop();
      recRef.current = null;
      setListening(false);
      return;
    }
    type SR = new () => {
      lang: string; interimResults: boolean; continuous: boolean;
      start: () => void; stop: () => void;
      onresult: ((e: { results: { 0: { 0: { transcript: string } } } }) => void) | null;
      onend: (() => void) | null;
    };
    const w = window as unknown as { SpeechRecognition?: SR; webkitSpeechRecognition?: SR };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) {
      setMsgs((m) => [
        ...m,
        { id: idRef.current++, from: "coach", at: Date.now(), chapterTitle: "Voice", move: { kind: "scope", text: "This browser has no speech recognition. Type instead — the coaching is identical." } },
      ]);
      return;
    }
    const rec = new Ctor();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (e) => {
      const t = e.results[0][0].transcript;
      setListening(false);
      send(t);
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;
    rec.start();
    setListening(true);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
      <div className="flex min-h-[520px] flex-col rounded-2xl border border-white/[0.08] bg-white/[0.022]">
        <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
          <Sparkles className="h-3.5 w-3.5 text-plasma-300" />
          <span className="text-[12px] font-medium text-white">Physics coach</span>
          <span className="rounded-full border border-white/10 px-2 py-0.5 text-[9.5px] text-ink-400">hints only</span>
          <div className="ml-auto flex items-center gap-1.5">
            <button
              onClick={toggleMic}
              className={cn(
                "grid h-7 w-7 place-items-center rounded-lg border transition-colors",
                listening ? "border-tachyon-400/50 bg-tachyon-400/10 text-tachyon-300" : "border-white/10 text-ink-400 hover:border-white/25",
              )}
              aria-label="voice input"
            >
              {listening ? <MicOff className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
            </button>
            <button
              onClick={() => setSpeak((v) => !v)}
              disabled={!voiceOk}
              className={cn(
                "grid h-7 w-7 place-items-center rounded-lg border transition-colors",
                speak ? "border-gluon-400/40 bg-gluon-400/10 text-gluon-300" : "border-white/10 text-ink-400 hover:border-white/25",
                !voiceOk && "opacity-40",
              )}
              aria-label="spoken replies"
            >
              {speak ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
            </button>
          </div>
        </div>

        <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {msgs.map((m) => (
            <div key={m.id} className={cn("flex", m.from === "you" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[86%] rounded-2xl px-4 py-2.5",
                  m.from === "you"
                    ? "bg-plasma-500/15 text-ink-100"
                    : "border border-white/[0.07] bg-white/[0.03] text-ink-200",
                )}
              >
                {m.from === "coach" && m.chapterTitle && m.chapterTitle !== "Coach" && (
                  <div className="mb-1 flex items-center gap-1.5 text-[9.5px] uppercase tracking-wider text-ink-500">
                    {m.chapterTitle}
                    {m.entry && (
                      <Link href={`/encyclopedia#${m.entry.id}`} className="normal-case tracking-normal text-plasma-300 hover:text-plasma-200">
                        · {m.entry.term}
                      </Link>
                    )}
                  </div>
                )}
                <p className="text-[12.5px] leading-relaxed whitespace-pre-wrap">{m.move.text}</p>
                {"formula" in m.move && m.move.formula && (
                  <div className="mt-2 rounded-lg border border-white/[0.06] bg-black/25 px-3 py-2">
                    <div className="text-[9.5px] text-ink-500">{m.move.formula.name}</div>
                    <Tex block className="mt-1 text-[13px] text-ink-100">{m.move.formula.latex}</Tex>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <div className="border-t border-white/[0.06] p-3">
          <div className="flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              rows={2}
              placeholder="Paste a problem, or describe where you are stuck…"
              className="max-h-32 min-h-[44px] flex-1 resize-none rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[12.5px] text-white placeholder:text-ink-600 focus:border-white/25 focus:outline-none"
            />
            <button
              onClick={() => send()}
              disabled={!input.trim()}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-ink-950 disabled:opacity-40"
              aria-label="send"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.022] p-4">
          <div className="flex items-center gap-1.5">
            <ShieldQuestion className="h-3.5 w-3.5 text-ink-400" />
            <span className="text-[11px] font-medium text-ink-200">How this coach behaves</span>
          </div>
          <ul className="mt-3 space-y-2">
            {COACH_RULES.map((r) => (
              <li key={r} className="flex gap-2 text-[11px] leading-relaxed text-ink-400">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-plasma-400" />
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.022] p-4">
          <div className="text-[11px] font-medium text-ink-200">Local, private, offline-capable</div>
          <p className="mt-2 text-[10.5px] leading-relaxed text-ink-500">
            The coach runs entirely in your browser from the chapter data — no query leaves your device. That is why
            it is fast, private and free.
          </p>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.022] p-4">
          <div className="text-[11px] font-medium text-ink-200">Try asking</div>
          <div className="mt-2 space-y-1">
            {[
              "I'm stuck on rotation",
              "Why is angular momentum conserved?",
              "Rolling without slipping",
              "How do I attack an INPhO mechanics problem?",
            ].map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="block w-full rounded-lg border border-white/[0.06] px-2.5 py-1.5 text-left text-[10.5px] text-ink-400 transition-colors hover:border-white/20 hover:text-ink-200"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
