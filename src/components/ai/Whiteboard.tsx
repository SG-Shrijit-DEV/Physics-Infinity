"use client";

import { useEffect, useRef, useState } from "react";
import { Eraser, Trash2, Download, PenLine } from "lucide-react";

const COLORS = ["#e8ecf5", "#5b8dff", "#f7b955", "#4edbb0", "#bf7dff", "#ff7d9d"];

export function Whiteboard() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [color, setColor] = useState(COLORS[0]);
  const [width, setWidth] = useState(2);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.fillStyle = "#0a0d14";
    ctx.fillRect(0, 0, rect.width, rect.height);
    // faint grid
    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;
    for (let x = 0; x < rect.width; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, rect.height);
      ctx.stroke();
    }
    for (let y = 0; y < rect.height; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y);
      ctx.stroke();
    }
  }, []);

  function pos(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function down(e: React.PointerEvent<HTMLCanvasElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    last.current = pos(e);
  }

  function move(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const ctx = ref.current?.getContext("2d");
    if (!ctx || !last.current) return;
    const p = pos(e);
    ctx.strokeStyle = erasing ? "#0a0d14" : color;
    ctx.lineWidth = erasing ? width * 6 : width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
  }

  function up() {
    drawing.current = false;
    last.current = null;
  }

  function clear() {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#0a0d14";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.scale(dpr, dpr);
    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    for (let x = 0; x < rect.width; x += 24) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, rect.height); ctx.stroke();
    }
    for (let y = 0; y < rect.height; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(rect.width, y); ctx.stroke();
    }
  }

  function save() {
    const canvas = ref.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.download = "physics-whiteboard.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  }

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-1.5">
        {COLORS.map((c) => (
          <button
            key={c}
            onClick={() => { setColor(c); setErasing(false); }}
            style={{ background: c }}
            className={`h-5 w-5 rounded-full ring-offset-2 ring-offset-ink-950 transition ${color === c && !erasing ? "ring-2 ring-white/70" : "opacity-70 hover:opacity-100"}`}
            aria-label={`colour ${c}`}
          />
        ))}
        <span className="mx-1 h-4 w-px bg-white/10" />
        <button
          onClick={() => setErasing((v) => !v)}
          className={`grid h-6 w-6 place-items-center rounded-md border ${erasing ? "border-tachyon-400/50 bg-tachyon-400/10 text-tachyon-300" : "border-white/10 text-ink-400"}`}
          aria-label="eraser"
        >
          <Eraser className="h-3 w-3" />
        </button>
        <input
          type="range" min={1} max={8} value={width}
          onChange={(e) => setWidth(Number(e.target.value))}
          className="h-1 w-16 accent-plasma-400"
          aria-label="thickness"
        />
        <button onClick={clear} className="ml-auto flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 text-[10px] text-ink-400 hover:border-white/25 hover:text-ink-200">
          <Trash2 className="h-2.5 w-2.5" /> Clear
        </button>
        <button onClick={save} className="flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 text-[10px] text-ink-400 hover:border-white/25 hover:text-ink-200">
          <Download className="h-2.5 w-2.5" /> Save
        </button>
      </div>
      <canvas
        ref={ref}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        className="h-[340px] w-full cursor-crosshair touch-none rounded-xl border border-white/10"
      />
      <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-ink-600">
        <PenLine className="h-2.5 w-2.5" /> Draw free body diagrams, graphs, or sketch the calculation.
      </div>
    </div>
  );
}
