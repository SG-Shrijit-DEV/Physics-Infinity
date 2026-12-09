"use client";

import { useEffect, useRef, useState } from "react";
import { useCanvas, grid, arrow } from "./useCanvas";

const PLASMA = "#5b8dff";
const PHOTON = "#f7b955";
const QUARK = "#bf7dff";
const INK = "rgba(255,255,255,0.55)";

function Slider({
  label, value, min, max, step = 1, unit = "", onChange, fmt,
}: {
  label: string; value: number; min: number; max: number; step?: number; unit?: string;
  onChange: (v: number) => void; fmt?: (v: number) => string;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-[11.5px] font-medium text-ink-300">{label}</span>
        <span className="font-mono text-[11.5px] tabular text-ink-100">
          {fmt ? fmt(value) : value}
          {unit ? <span className="ml-0.5 text-ink-400">{unit}</span> : null}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-plasma-400 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
      />
    </label>
  );
}

function Readout({ items }: { items: [string, string][] }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map(([k, v]) => (
        <div key={k} className="rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-2">
          <div className="text-[10px] text-ink-500">{k}</div>
          <div className="mt-0.5 font-mono text-[12px] tabular text-white">{v}</div>
        </div>
      ))}
    </div>
  );
}

function Shell({ canvas, controls, readout }: { canvas: React.ReactNode; controls: React.ReactNode; readout: React.ReactNode }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-ink-950/70">
        {canvas}
      </div>
      <div className="space-y-4">
        <div className="space-y-3 rounded-2xl border border-white/8 bg-white/[0.02] p-4">{controls}</div>
        {readout}
      </div>
    </div>
  );
}

/* ─────────── Projectile ─────────── */
export function ProjectileSim() {
  const [v0, setV0] = useState(28);
  const [angle, setAngle] = useState(45);
  const [g, setG] = useState(9.8);
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([]);
  const [running, setRunning] = useState(false);
  const state = useRef({ x: 0, y: 0, vx: 0, vy: 0, t: 0, landed: false });

  const reset = () => {
    const rad = (angle * Math.PI) / 180;
    state.current = { x: 0, y: 0, vx: v0 * Math.cos(rad), vy: v0 * Math.sin(rad), t: 0, landed: false };
    setTrail([]);
    setRunning(false);
  };

  // Changing a control re-arms the shot inside the same update, so there is no
  // effect that mirrors state back into state.
  const setLaunch = (fn: () => void) => {
    fn();
    setTrail([]);
    setRunning(false);
  };

  const range = (v0 * v0 * Math.sin((2 * angle * Math.PI) / 180)) / g;
  const hmax = (v0 * v0 * Math.pow(Math.sin((angle * Math.PI) / 180), 2)) / (2 * g);
  const tof = (2 * v0 * Math.sin((angle * Math.PI) / 180)) / g;

  const ref = useCanvas(({ ctx, w, h, dt }) => {
    grid(ctx, w, h, 40, 0.045);
    const s = state.current;
    if (running && !s.landed) {
      s.vx = s.vx;
      s.vy -= g * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.t += dt;
      if (s.y <= 0 && s.t > 0.05) {
        s.y = 0;
        s.landed = true;
        setRunning(false);
      }
    }
    const scale = Math.min((w - 60) / Math.max(1, range * 1.15), (h - 60) / Math.max(1, hmax * 1.6));
    const ox = 30;
    const oy = h - 30;
    // ground
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, oy);
    ctx.lineTo(w, oy);
    ctx.stroke();
    // predicted path
    ctx.beginPath();
    ctx.strokeStyle = "rgba(247,185,85,0.35)";
    ctx.setLineDash([4, 5]);
    for (let i = 0; i <= 80; i++) {
      const t = (tof * i) / 80;
      const px = ox + v0 * Math.cos((angle * Math.PI) / 180) * t * scale;
      const py = oy - (v0 * Math.sin((angle * Math.PI) / 180) * t - 0.5 * g * t * t) * scale;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    // trail
    ctx.beginPath();
    ctx.strokeStyle = PHOTON;
    ctx.lineWidth = 2;
    if (trail.length) {
      trail.forEach((p, i) => {
        const px = ox + p.x * scale;
        const py = oy - p.y * scale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }
    // ball
    const bx = ox + s.x * scale;
    const by = oy - s.y * scale;
    ctx.beginPath();
    ctx.fillStyle = "#fff";
    ctx.shadowColor = PHOTON;
    ctx.shadowBlur = 18;
    ctx.arc(bx, by, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    // velocity vector
    arrow(ctx, bx, by, bx + s.vx * 1.6, by - s.vy * 1.6, "rgba(255,255,255,0.5)", 1.2, 5);
    // labels
    ctx.fillStyle = INK;
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillText(`x = ${s.x.toFixed(1)} m`, 12, 20);
    ctx.fillText(`y = ${s.y.toFixed(1)} m`, 12, 36);
    if (running) setTrail((p) => (p.length > 600 ? p : [...p, { x: s.x, y: Math.max(0, s.y) }]));
  });

  return (
    <Shell
      canvas={<canvas ref={ref} className="block h-[380px] w-full sm:h-[440px]" />}
      controls={
        <>
          <Slider label="Launch speed" value={v0} min={8} max={60} step={1} unit="m/s" onChange={(v) => setLaunch(() => setV0(v))} />
          <Slider label="Launch angle" value={angle} min={5} max={85} step={1} unit="°" onChange={(v) => setLaunch(() => setAngle(v))} />
          <Slider label="Gravity" value={g} min={1.6} max={24.8} step={0.1} unit="m/s²" onChange={(v) => setLaunch(() => setG(v))} />
          <div className="flex gap-2 pt-1">
            <button
              onClick={() => { reset(); setRunning(true); }}
              className="h-9 flex-1 rounded-full bg-white text-[12.5px] font-semibold text-ink-950"
            >
              Launch
            </button>
            <button onClick={reset} className="h-9 rounded-full border border-white/12 px-3 text-[12.5px] text-ink-200">
              Reset
            </button>
          </div>
        </>
      }
      readout={<Readout items={[["Range", `${range.toFixed(1)} m`], ["Max height", `${hmax.toFixed(1)} m`], ["Time of flight", `${tof.toFixed(2)} s`], ["Speed at apex", `${(v0 * Math.cos((angle * Math.PI) / 180)).toFixed(1)} m/s`]]} />}
    />
  );
}

/* ─────────── SHM ─────────── */
export function SHMSim() {
  const [k, setK] = useState(40);
  const [m, setM] = useState(1);
  const [A, setA] = useState(90);
  const [damping, setDamping] = useState(0);
  const omega = Math.sqrt(k / m);
  const T = (2 * Math.PI) / omega;
  const [x, setX] = useState(A);
  const stateRef = useRef({ x: A, v: 0, t: 0 });

  useEffect(() => { stateRef.current = { x: A, v: 0, t: 0 }; }, [A, k, m]);

  const ref = useCanvas(({ ctx, w, h, dt }) => {
    const s = stateRef.current;
    const a = -omega * omega * s.x - 2 * damping * s.v;
    s.v += a * dt;
    s.x += s.v * dt;
    s.t += dt;
    setX(s.x);

    const cy = h * 0.42;
    const wallX = 60;
    const restX = w * 0.42;
    const px = restX + s.x;
    // wall
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fillRect(wallX - 14, cy - 60, 12, 120);
    // spring
    ctx.beginPath();
    ctx.strokeStyle = "rgba(255,255,255,0.4)";
    ctx.lineWidth = 1.4;
    const coils = 16;
    for (let i = 0; i <= coils; i++) {
      const t = i / coils;
      const xx = wallX + t * (px - 18 - wallX);
      const yy = cy + (i === 0 || i === coils ? 0 : (i % 2 ? -12 : 12));
      if (i === 0) ctx.moveTo(xx, yy);
      else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
    // mass
    const size = 34 + m * 6;
    ctx.fillStyle = "rgba(191,125,255,0.18)";
    ctx.strokeStyle = QUARK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(px, cy - size / 2, size, size, 8);
    ctx.fill();
    ctx.stroke();
    // amplitude guides
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.setLineDash([3, 4]);
    [restX - Math.abs(A), restX + Math.abs(A)].forEach((gx) => {
      ctx.beginPath();
      ctx.moveTo(gx, cy - 90);
      ctx.lineTo(gx, cy + 90);
      ctx.stroke();
    });
    ctx.setLineDash([]);
    // energy bars
    const KE = 0.5 * k * Math.pow(s.v / omega, 2) / 1;
    const kk = 0.5 * k * s.x * s.x;
    const total = Math.max(1, 0.5 * k * A * A);
    const bw = 26;
    const baseY = h - 30;
    const maxH = 90;
    ctx.fillStyle = "rgba(78,219,176,0.7)";
    ctx.fillRect(w - 90, baseY - (KE / total) * maxH, bw, (KE / total) * maxH);
    ctx.fillStyle = "rgba(191,125,255,0.7)";
    ctx.fillRect(w - 54, baseY - (kk / total) * maxH, bw, (kk / total) * maxH);
    ctx.fillStyle = INK;
    ctx.font = "10px ui-monospace, monospace";
    ctx.fillText("KE", w - 88, baseY + 12);
    ctx.fillText("PE", w - 52, baseY + 12);
    ctx.fillText(`t = ${s.t.toFixed(1)} s`, 14, 22);
  });

  return (
    <Shell
      canvas={<canvas ref={ref} className="block h-[380px] w-full sm:h-[440px]" />}
      controls={
        <>
          <Slider label="Spring constant" value={k} min={10} max={120} unit="N/m" onChange={setK} />
          <Slider label="Mass" value={m} min={0.3} max={4} step={0.1} unit="kg" onChange={setM} />
          <Slider label="Amplitude" value={A} min={20} max={140} unit="px" onChange={setA} />
          <Slider label="Damping" value={damping} min={0} max={1.2} step={0.02} onChange={setDamping} />
        </>
      }
      readout={<Readout items={[["Angular freq ω", `${omega.toFixed(2)} rad/s`], ["Period T", `${T.toFixed(2)} s`], ["Frequency f", `${(1 / T).toFixed(2)} Hz`], ["Displacement", `${x.toFixed(1)} px`]]} />}
    />
  );
}

/* ─────────── Waves ─────────── */
export function WavesSim() {
  const [f1, setF1] = useState(2);
  const [f2, setF2] = useState(2.4);
  const [amp2, setAmp2] = useState(1);
  const ref = useCanvas(({ ctx, w, h, t }) => {
    grid(ctx, w, h, 40, 0.035);
    const mid = h * 0.35;
    const draw = (fn: (x: number) => number, color: string, yOff: number, alpha = 1, width = 1.6) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = width;
      for (let x = 0; x <= w; x += 2) {
        const y = yOff - fn(x) * 44;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
    };
    const kx = (Math.PI * 2) / 220;
    const y1 = (x: number) => Math.sin(kx * x - 2 * Math.PI * f1 * t);
    const y2 = (x: number) => amp2 * Math.sin(kx * x - 2 * Math.PI * f2 * t + 1);
    draw(y1, "rgba(91,141,255,0.55)", mid);
    draw(y2, "rgba(78,219,176,0.55)", mid);
    draw((x) => (y1(x) + y2(x)) / (1 + amp2), "rgba(255,255,255,0.95)", mid + h * 0.3, 1, 2);
    ctx.fillStyle = INK;
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillText("wave 1", 14, mid - 60);
    ctx.fillText("wave 2", 90, mid - 60);
    ctx.fillText("superposition", 14, mid + h * 0.3 - 70);
  });
  return (
    <Shell
      canvas={<canvas ref={ref} className="block h-[380px] w-full sm:h-[440px]" />}
      controls={
        <>
          <Slider label="Frequency 1" value={f1} min={0.5} max={6} step={0.1} unit="Hz" onChange={setF1} />
          <Slider label="Frequency 2" value={f2} min={0.5} max={6} step={0.1} unit="Hz" onChange={setF2} />
          <Slider label="Amplitude 2" value={amp2} min={0} max={2} step={0.05} onChange={setAmp2} />
        </>
      }
      readout={<Readout items={[["Beat frequency", `${Math.abs(f2 - f1).toFixed(2)} Hz`], ["Beat period", `${Math.abs(f2 - f1) < 0.01 ? "∞" : (1 / Math.abs(f2 - f1)).toFixed(2)} s`], ["Sum amplitude", `${(1 + amp2).toFixed(2)}`], ["Cancel when", amp2 === 1 ? "equal amplitude" : "unequal"]]} />}
    />
  );
}

/* ─────────── YDSE ─────────── */
export function YDSESim() {
  const [lam, setLam] = useState(550);
  const [d, setSlit] = useState(0.4);
  const [D, setScreen] = useState(1.4);
  const beta = (lam * 1e-9 * D) / (d * 1e-3);
  const ref = useCanvas(({ ctx, w, h }) => {
    for (let x = 0; x < w; x += 2) {
      const px = ((x - w / 2) / w) * 30e-3; // metres on the screen
      const phase = (Math.PI * px * (d * 1e-3)) / (lam * 1e-9 * D);
      const I = Math.pow(Math.cos(phase), 2);
      ctx.fillStyle = `rgba(${lam > 500 ? "255,220,140" : "160,190,255"},${0.06 + 0.9 * I})`;
      ctx.fillRect(x, 0, 2, h);
    }
    // slit schematic on the left
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(0, 0, w, 40);
    ctx.fillStyle = INK;
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillText(`β = ${(beta * 1000).toFixed(3)} mm`, 14, h - 16);
    ctx.fillText(`λ = ${lam} nm   d = ${d} mm   D = ${D} m`, 14, 18);
  }, [lam, d, D]);
  return (
    <Shell
      canvas={<canvas ref={ref} className="block h-[380px] w-full sm:h-[440px]" />}
      controls={
        <>
          <Slider label="Wavelength" value={lam} min={380} max={750} step={5} unit="nm" onChange={setLam} />
          <Slider label="Slit separation d" value={d} min={0.1} max={1.5} step={0.05} unit="mm" onChange={setSlit} />
          <Slider label="Screen distance D" value={D} min={0.4} max={2.5} step={0.1} unit="m" onChange={setScreen} />
        </>
      }
      readout={<Readout items={[["Fringe width β", `${(beta * 1000).toFixed(3)} mm`], ["Order at 5 mm", `${Math.round((5e-3 * d * 1e-3) / (lam * 1e-9 * D))}`], ["λ colour", lam < 450 ? "violet" : lam < 495 ? "blue" : lam < 570 ? "green" : lam < 590 ? "yellow" : lam < 620 ? "orange" : "red"], ["Coherence needed", "same source"]]} />}
    />
  );
}

/* ─────────── Pendulum ─────────── */
export function PendulumSim() {
  const [L, setL] = useState(1);
  const [damp, setDamp] = useState(0.06);
  const [g, setG] = useState(9.8);
  const state = useRef({ th: 0.5, om: 0, t: 0 });
  // Releasing the bob is an event, not a render-time read: the reset lives in the
  // handlers for the controls that change the swing.
  const restartSwing = () => { state.current = { th: 0.5, om: 0, t: 0 }; };
  const T = 2 * Math.PI * Math.sqrt(L / g);
  // The canvas animates outside React, so the readout samples the live angle a few
  // times a second instead of peeking at a ref during render.
  const [live, setLive] = useState(0.5);
  useEffect(() => {
    const id = setInterval(() => setLive(state.current.th), 250);
    return () => clearInterval(id);
  }, []);
  const ref = useCanvas(({ ctx, w, h, dt }) => {
    const s = state.current;
    const alpha = -(g / L) * Math.sin(s.th) - damp * s.om;
    s.om += alpha * dt;
    s.th += s.om * dt;
    s.t += dt;
    const px = Math.min(w, h) * 0.36;
    const ox = w / 2;
    const oy = 40;
    const bx = ox + px * Math.sin(s.th);
    const by = oy + px * Math.cos(s.th);
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(bx, by);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.1)";
    ctx.fillRect(ox - 26, oy - 6, 52, 6);
    ctx.beginPath();
    ctx.fillStyle = PHOTON;
    ctx.shadowColor = PHOTON;
    ctx.shadowBlur = 22;
    ctx.arc(bx, by, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    // angle arc
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox, oy + px + 20);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = INK;
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillText(`θ = ${(s.th * 57.2958).toFixed(1)}°`, 14, 22);
    ctx.fillText(`T = ${T.toFixed(2)} s`, 14, 40);
  });
  return (
    <Shell
      canvas={<canvas ref={ref} className="block h-[380px] w-full sm:h-[440px]" />}
      controls={
        <>
          <Slider label="Length" value={L} min={0.3} max={3} step={0.05} unit="m" onChange={(v) => { setL(v); restartSwing(); }} />
          <Slider label="Gravity" value={g} min={1.6} max={20} step={0.1} unit="m/s²" onChange={(v) => { setG(v); restartSwing(); }} />
          <Slider label="Damping" value={damp} min={0} max={0.6} step={0.01} onChange={setDamp} />
          <button onClick={restartSwing} className="h-9 w-full rounded-full border border-white/12 text-[12.5px] text-ink-200">
            Restart swing
          </button>
        </>
      }
      readout={<Readout items={[["Period T", `${T.toFixed(2)} s`], ["Frequency", `${(1 / T).toFixed(2)} Hz`], ["Small-angle check", `${(live * 57.2958).toFixed(0)}° → ${Math.abs(live) < 0.2 ? "valid" : "approximation drifts"}`], ["Damping regime", damp === 0 ? "undamped" : damp < 0.25 ? "underdamped" : "heavy"]]} />}
    />
  );
}

/* ─────────── Orbit ─────────── */
export function OrbitSim() {
  const [vFactor, setVFactor] = useState(1);
  const [r0, setR0] = useState(160);
  const traj = useRef<{ x: number; y: number }[]>([]);
  const body = useRef({ x: 0, y: 0, vx: 0, vy: 0 });
  const initRef = useRef({ r0, vFactor });
  const GM = 4.6e5;

  const reset = () => {
    const v = Math.sqrt(GM / r0) * vFactor;
    body.current = { x: r0, y: 0, vx: 0, vy: v };
    traj.current = [];
    initRef.current = { r0, vFactor };
  };
  useEffect(reset, [vFactor, r0]);

  const ref = useCanvas(({ ctx, w, h, dt }) => {
    const cx = w / 2;
    const cy = h / 2;
    const b = body.current;
    const r = Math.hypot(b.x, b.y);
    const steps = 6;
    for (let i = 0; i < steps; i++) {
      const d = dt / steps;
      const a = -GM / (r * r * r);
      b.vx += a * b.x * d;
      b.vy += a * b.y * d;
      b.x += b.vx * d;
      b.y += b.vy * d;
    }
    if (traj.current.length < 1400) traj.current.push({ x: b.x, y: b.y });
    if (Math.hypot(b.x, b.y) > 1600) traj.current = [];

    // star
    ctx.beginPath();
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 34);
    grad.addColorStop(0, "rgba(255,220,140,0.95)");
    grad.addColorStop(0.45, "rgba(247,185,85,0.35)");
    grad.addColorStop(1, "rgba(247,185,85,0)");
    ctx.fillStyle = grad;
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = "#f7b955";
    ctx.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx.fill();

    // trajectory
    ctx.beginPath();
    ctx.strokeStyle = "rgba(91,141,255,0.75)";
    ctx.lineWidth = 1.5;
    traj.current.forEach((p, i) => {
      const px = cx + p.x;
      const py = cy + p.y;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    // body
    ctx.beginPath();
    ctx.fillStyle = "#fff";
    ctx.shadowColor = PLASMA;
    ctx.shadowBlur = 16;
    ctx.arc(cx + b.x, cy + b.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = INK;
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillText(`r = ${r.toFixed(0)} px`, 14, 22);
    ctx.fillText(`v/v_circular = ${vFactor.toFixed(2)}`, 14, 40);
    ctx.fillText(vFactor < 1 ? "sub-orbital — the satellite falls in" : vFactor >= Math.sqrt(2) - 0.01 ? "escape trajectory" : "bound ellipse", 14, 58);
  });
  return (
    <Shell
      canvas={<canvas ref={ref} className="block h-[380px] w-full sm:h-[440px]" />}
      controls={
        <>
          <Slider label="Launch radius" value={r0} min={70} max={240} unit="px" onChange={setR0} />
          <Slider label="Speed (× circular)" value={vFactor} min={0.5} max={1.6} step={0.02} onChange={setVFactor} />
          <div className="rounded-xl border border-white/8 bg-white/[0.02] p-2.5 text-[11px] leading-relaxed text-ink-400">
            At 1.00× the orbit is circular. Below that it becomes an ellipse with the star at a focus; at √2 ≈ 1.414× it escapes.
          </div>
        </>
      }
      readout={<Readout items={[["Escape factor", "√2 = 1.414"], ["Circular speed", "√(GM/r)"], ["Regime", vFactor < 0.99 ? "elliptical, inside" : vFactor > 1.42 ? "escape" : "bound orbit"], ["Energy sign", vFactor >= 1.414 ? "E ≥ 0" : "E < 0"]]} />}
    />
  );
}

/* ─────────── Electric field ─────────── */
export function FieldSim() {
  const [q1, setQ1] = useState(1);
  const [q2, setQ2] = useState(-1);
  const ref = useCanvas(({ ctx, w, h }) => {
    const p1 = { x: w * 0.35, y: h * 0.5 };
    const p2 = { x: w * 0.65, y: h * 0.5 };
    const k = 9000;
    const fieldAt = (x: number, y: number) => {
      let ex = 0;
      let ey = 0;
      const add = (p: { x: number; y: number }, q: number) => {
        const dx = x - p.x;
        const dy = y - p.y;
        const r2 = dx * dx + dy * dy + 120;
        const inv = (k * q) / (r2 * Math.sqrt(r2));
        ex += dx * inv;
        ey += dy * inv;
      };
      add(p1, q1);
      add(p2, q2);
      return { ex, ey, mag: Math.hypot(ex, ey) };
    };
    // field lines
    for (let y = 10; y < h; y += 26) {
      for (let x = 10; x < w; x += 26) {
        const f = fieldAt(x, y);
        const len = Math.min(11, 4 + Math.log1p(f.mag) * 2.2);
        if (f.mag < 1e-6) continue;
        const ux = f.ex / f.mag;
        const uy = f.ey / f.mag;
        ctx.strokeStyle = `rgba(91,141,255,${Math.min(0.5, 0.1 + f.mag / 60)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x - ux * len / 2, y - uy * len / 2);
        ctx.lineTo(x + ux * len / 2, y + uy * len / 2);
        ctx.stroke();
      }
    }
    // equipotentials (V = 0 plane for dipole)
    if (q1 === -q2) {
      ctx.strokeStyle = "rgba(78,219,176,0.35)";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(w / 2, 0);
      ctx.lineTo(w / 2, h);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    // charges
    const drawQ = (p: { x: number; y: number }, q: number) => {
      const isPos = q > 0;
      ctx.beginPath();
      ctx.fillStyle = isPos ? "rgba(247,185,85,0.18)" : "rgba(91,141,255,0.18)";
      ctx.strokeStyle = isPos ? PHOTON : PLASMA;
      ctx.lineWidth = 2;
      ctx.arc(p.x, p.y, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = "600 16px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(isPos ? "+" : "−", p.x, p.y + 1);
      ctx.textAlign = "start";
      ctx.textBaseline = "alphabetic";
    };
    drawQ(p1, q1);
    drawQ(p2, q2);
    ctx.fillStyle = INK;
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillText(`q₁ = ${q1 > 0 ? "+" : ""}${q1} μC     q₂ = ${q2 > 0 ? "+" : ""}${q2} μC`, 14, 22);
    ctx.fillText(q1 * q2 < 0 ? "opposite charges — attractive, dipole field" : "like charges — repulsive, neutral point between", 14, 40);
  }, [q1, q2]);
  return (
    <Shell
      canvas={<canvas ref={ref} className="block h-[380px] w-full sm:h-[440px]" />}
      controls={
        <>
          <Slider label="Charge 1" value={q1} min={-3} max={3} step={1} unit="μC" onChange={setQ1} />
          <Slider label="Charge 2" value={q2} min={-3} max={3} step={1} unit="μC" onChange={setQ2} />
          <div className="rounded-xl border border-white/8 bg-white/[0.02] p-2.5 text-[11px] leading-relaxed text-ink-400">
            Arrow length is field magnitude. The dashed line is the zero-potential plane, which exists only for equal and opposite charges.
          </div>
        </>
      }
      readout={<Readout items={[["Configuration", q1 * q2 < 0 ? "dipole" : q1 * q2 === 0 ? "single charge" : "like charges"], ["Force", q1 * q2 < 0 ? "attractive" : "repulsive"], ["Field at midpoint", q1 + q2 === 0 ? "non-zero (V = 0)" : "along the axis"], ["Equipotential", "⊥ field lines"]]} />}
    />
  );
}

/* ─────────── Lens ─────────── */
export function LensSim() {
  const [f, setF] = useState(90);
  const [u, setU] = useState(200);
  const ref = useCanvas(({ ctx, w, h }) => {
    const axisY = h / 2;
    const lensX = w / 2;
    const objX = lensX - u;
    const objH = 52;
    const v = 1 / (1 / f - 1 / u);
    const imgX = lensX + v;
    const imgH = (v / u) * objH;

    // axis
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, axisY);
    ctx.lineTo(w, axisY);
    ctx.stroke();

    // lens
    ctx.strokeStyle = "rgba(78,219,176,0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(lensX, axisY, 14, 120, 0, 0, Math.PI * 2);
    ctx.stroke();
    // focal marks
    [lensX - f, lensX + f].forEach((fx) => {
      ctx.beginPath();
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.arc(fx, axisY, 3, 0, Math.PI * 2);
      ctx.fill();
    });

    // object arrow
    arrow(ctx, objX, axisY, objX, axisY - objH, PHOTON, 2.2, 7);
    // rays
    const rays = [
      // parallel to axis then through focus
      [[objX, axisY - objH], [lensX, axisY - objH], [imgX, axisY - imgH]],
      // through centre
      [[objX, axisY - objH], [lensX, axisY], [imgX, axisY - imgH]],
    ];
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 1.1;
    ctx.setLineDash([4, 4]);
    rays.forEach((r) => {
      ctx.beginPath();
      r.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    });
    ctx.setLineDash([]);
    // image
    const imgOn = Number.isFinite(v) && imgX > 0 && imgX < w;
    if (imgOn) {
      arrow(ctx, imgX, axisY, imgX, axisY - imgH, Math.abs(imgH) > 0 && imgH > 0 ? "#8fb4ff" : "#8fb4ff", 2.2, 7);
      ctx.fillStyle = INK;
      ctx.font = "11px ui-monospace, monospace";
      ctx.fillText(imgH > 0 ? "real, inverted" : "virtual, erect", imgX - 40, axisY + 82);
    }
    ctx.fillStyle = INK;
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillText(`f = ${f} px   u = ${u} px`, 14, 22);
    ctx.fillText(Number.isFinite(v) ? `v = ${v.toFixed(0)} px   m = ${(-v / u).toFixed(2)}` : "image at infinity", 14, 40);
  }, [f, u]);
  return (
    <Shell
      canvas={<canvas ref={ref} className="block h-[380px] w-full sm:h-[440px]" />}
      controls={
        <>
          <Slider label="Focal length" value={f} min={40} max={200} unit="px" onChange={setF} />
          <Slider label="Object distance u" value={u} min={30} max={420} unit="px" onChange={setU} />
          <div className="rounded-xl border border-white/8 bg-white/[0.02] p-2.5 text-[11px] leading-relaxed text-ink-400">
            Move the object inside the focal length (u &lt; f) to see the virtual, erect image that a magnifying glass produces.
          </div>
        </>
      }
      readout={<Readout items={[["Image distance v", "see canvas"], ["Magnification", u < f ? "> 1, virtual" : "inverted, real"], ["Object inside f?", u < f ? "yes — virtual image" : "no"], ["Lens type", "converging"]]} />}
    />
  );
}

/* ─────────── Kinetic gas ─────────── */
export function GasSim() {
  const [T, setT] = useState(300);
  const [n, setN] = useState(60);
  const parts = useRef<{ x: number; y: number; vx: number; vy: number }[]>([]);
  const initRef = useRef(0);
  useEffect(() => {
    const arr = [];
    for (let i = 0; i < n; i++) {
      const sp = Math.sqrt(T) * 0.12;
      const a = Math.random() * Math.PI * 2;
      arr.push({ x: Math.random() * 300, y: Math.random() * 200, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp });
    }
    parts.current = arr;
    initRef.current = n;
  }, [n, T]);

  const ref = useCanvas(({ ctx, w, h, dt }) => {
    const pad = 10;
    const speedScale = Math.sqrt(T / 300);
    parts.current.forEach((p) => {
      p.x += p.vx * dt * speedScale * 6;
      p.y += p.vy * dt * speedScale * 6;
      if (p.x < pad) { p.x = pad; p.vx = Math.abs(p.vx); }
      if (p.x > w - pad) { p.x = w - pad; p.vx = -Math.abs(p.vx); }
      if (p.y < pad) { p.y = pad; p.vy = Math.abs(p.vy); }
      if (p.y > h - pad) { p.y = h - pad; p.vy = -Math.abs(p.vy); }
    });
    // box
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.strokeRect(pad, pad, w - 2 * pad, h - 2 * pad);
    // molecules
    ctx.fillStyle = "rgba(255,125,157,0.9)";
    parts.current.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
      ctx.fill();
    });
    // speed histogram
    const bins = new Array(24).fill(0);
    parts.current.forEach((p) => {
      const v = Math.hypot(p.vx, p.vy) * 1;
      const b = Math.min(23, Math.floor((v / 6) * 24));
      bins[b]++;
    });
    const maxB = Math.max(1, ...bins);
    const hx = w - 190;
    const hy = h - 100;
    ctx.fillStyle = "rgba(255,255,255,0.03)";
    ctx.fillRect(hx, hy, 170, 80);
    bins.forEach((b, i) => {
      const bh = (b / maxB) * 70;
      ctx.fillStyle = "rgba(247,185,85,0.7)";
      ctx.fillRect(hx + 6 + i * 6.6, hy + 76 - bh, 5, bh);
    });
    ctx.fillStyle = INK;
    ctx.font = "10px ui-monospace, monospace";
    ctx.fillText("speed distribution", hx + 6, hy - 4);
    ctx.fillText(`T = ${T} K`, 16, 24);
  }, [T]);
  return (
    <Shell
      canvas={<canvas ref={ref} className="block h-[380px] w-full sm:h-[440px]" />}
      controls={
        <>
          <Slider label="Temperature" value={T} min={50} max={900} unit="K" onChange={setT} />
          <Slider label="Number of molecules" value={n} min={10} max={160} step={5} onChange={setN} />
          <div className="rounded-xl border border-white/8 bg-white/[0.02] p-2.5 text-[11px] leading-relaxed text-ink-400">
            Mean kinetic energy is proportional to T. Pressure on the walls comes from the momentum the molecules transfer on each collision.
          </div>
        </>
      }
      readout={<Readout items={[["v_rms (relative)", `${Math.sqrt(T / 300).toFixed(2)}×`], ["Mean KE", `∝ ${T} K`], ["Pressure", "from wall collisions"], ["Volume", "fixed box"]]} />}
    />
  );
}

/* ─────────── Relativity light clock ─────────── */
export function RelativitySim() {
  const [beta, setBeta] = useState(0.6);
  const gamma = 1 / Math.sqrt(1 - beta * beta);
  const ref = useCanvas(({ ctx, w, h, t }) => {
    const clockH = 150;
    const clockW = 46;
    const x0 = w * 0.2;
    const y0 = h * 0.5 - clockH / 2;
    // resting clock
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x0, y0, clockW, clockH);
    const ph1 = (t * 0.9) % 2;
    const yy1 = y0 + (ph1 < 1 ? ph1 : 2 - ph1) * clockH;
    ctx.beginPath();
    ctx.fillStyle = PHOTON;
    ctx.shadowColor = PHOTON;
    ctx.shadowBlur = 14;
    ctx.arc(x0 + clockW / 2, yy1, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // moving clock
    const period = 2 * 0.9 * gamma;
    const x1 = x0 + 150 + ((t * 70 * beta) % (w * 0.5));
    ctx.strokeStyle = "rgba(91,141,255,0.6)";
    ctx.strokeRect(x1, y0, clockW, clockH);
    const ph2 = ((t * 0.9) / gamma) % 2;
    const yy2 = y0 + (ph2 < 1 ? ph2 : 2 - ph2) * clockH;
    // zigzag path of the photon
    ctx.beginPath();
    ctx.strokeStyle = "rgba(91,141,255,0.25)";
    ctx.setLineDash([3, 4]);
    ctx.moveTo(x1, y0);
    ctx.lineTo(x1 + clockW / 2, y0 + clockH / 2);
    ctx.lineTo(x1, y0 + clockH);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.fillStyle = PLASMA;
    ctx.shadowColor = PLASMA;
    ctx.shadowBlur = 14;
    ctx.arc(x1 + clockW / 2, yy2, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = INK;
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillText("clock at rest", x0 - 4, y0 - 12);
    ctx.fillText("clock in motion", x1 - 24, y0 - 12);
    ctx.fillText(`β = ${beta.toFixed(2)}   γ = ${gamma.toFixed(3)}`, 14, 22);
    ctx.fillText(`moving clock period = ${(period / 1.8).toFixed(2)} × rest period`, 14, 40);
  }, [beta]);
  return (
    <Shell
      canvas={<canvas ref={ref} className="block h-[380px] w-full sm:h-[440px]" />}
      controls={
        <>
          <Slider label="Speed β = v/c" value={beta} min={0} max={0.95} step={0.01} onChange={setBeta} />
          <div className="rounded-xl border border-white/8 bg-white/[0.02] p-2.5 text-[11px] leading-relaxed text-ink-400">
            The moving clock&apos;s photon has to travel a longer diagonal path, so fewer ticks fit into the same lab time. Nothing is wrong with the clock — time itself is measured differently.
          </div>
        </>
      }
      readout={<Readout items={[["Lorentz factor γ", gamma.toFixed(3)], ["Time dilation", `${(gamma * 100).toFixed(0)}%`], ["Length contraction", `${(100 / gamma).toFixed(0)}%`], ["At β→1", "γ → ∞"]]} />}
    />
  );
}

export const SIM_COMPONENTS: Record<string, () => React.JSX.Element> = {
  projectile: ProjectileSim,
  shm: SHMSim,
  waves: WavesSim,
  ydse: YDSESim,
  pendulum: PendulumSim,
  orbit: OrbitSim,
  field: FieldSim,
  lens: LensSim,
  gas: GasSim,
  relativity: RelativitySim,
};

