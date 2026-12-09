import { cn } from "@/lib/cn";

export function Chip({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "plasma" | "photon" | "gluon" | "quark" | "tachyon" | "solid";
  className?: string;
}) {
  const tones: Record<string, string> = {
    neutral: "bg-white/[0.04] text-ink-300 border-white/8",
    plasma: "bg-plasma-500/10 text-plasma-300 border-plasma-500/25",
    photon: "bg-photon-400/10 text-photon-300 border-photon-400/25",
    gluon: "bg-gluon-400/10 text-gluon-300 border-gluon-400/25",
    quark: "bg-quark-400/10 text-quark-300 border-quark-400/25",
    tachyon: "bg-tachyon-400/10 text-tachyon-400 border-tachyon-400/25",
    solid: "bg-white text-ink-950 border-transparent",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Progress({
  value,
  className,
  tone = "plasma",
  height = 6,
}: {
  value: number;
  className?: string;
  tone?: "plasma" | "photon" | "gluon" | "quark" | "tachyon";
  height?: number;
}) {
  const grads: Record<string, string> = {
    plasma: "from-plasma-500 via-plasma-400 to-plasma-300",
    photon: "from-photon-500 via-photon-400 to-photon-300",
    gluon: "from-gluon-500 via-gluon-400 to-gluon-300",
    quark: "from-quark-500 via-quark-400 to-quark-300",
    tachyon: "from-tachyon-500 via-tachyon-400 to-tachyon-400",
  };
  return (
    <div
      className={cn("relative w-full overflow-hidden rounded-full bg-white/[0.06]", className)}
      style={{ height }}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-700", grads[tone])}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

export function Card({
  children,
  className,
  hover = false,
  id,
  as: As = "div",
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  id?: string;
  as?: React.ElementType;
}) {
  return (
    <As
      id={id}
      className={cn(
        "relative rounded-3xl border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.015] backdrop-blur-xl",
        hover && "transition-all duration-300 hover:border-white/15 hover:from-white/[0.07] hover:to-white/[0.025] hover:-translate-y-0.5",
        className,
      )}
    >
      {children}
    </As>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent", className)} />;
}

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="h-1 w-1 rounded-full bg-plasma-400 shadow-[0_0_12px_2px_rgba(91,141,255,0.8)]" />
      <span className="eyebrow">{children}</span>
    </div>
  );
}

export function Stat({
  value,
  label,
  sub,
  className,
}: {
  value: React.ReactNode;
  label: string;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={cn("", className)}>
      <div className="display text-3xl text-white tabular sm:text-4xl">{value}</div>
      <div className="mt-1.5 text-[12px] font-medium text-ink-300">{label}</div>
      {sub ? <div className="mt-0.5 text-[11px] text-ink-400">{sub}</div> : null}
    </div>
  );
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.015] px-6 py-16 text-center">
      <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-ink-300">
        ✦
      </div>
      <h3 className="text-base font-medium text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-400">{body}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export const TONE_TEXT: Record<string, string> = {
  plasma: "text-plasma-300",
  photon: "text-photon-300",
  gluon: "text-gluon-300",
  quark: "text-quark-300",
  tachyon: "text-tachyon-400",
  neutral: "text-ink-300",
};

export const TONE_BG: Record<string, string> = {
  plasma: "bg-plasma-500/12 border-plasma-400/25 text-plasma-300",
  photon: "bg-photon-400/12 border-photon-400/25 text-photon-300",
  gluon: "bg-gluon-400/12 border-gluon-400/25 text-gluon-300",
  quark: "bg-quark-400/12 border-quark-400/25 text-quark-300",
  tachyon: "bg-tachyon-400/12 border-tachyon-400/25 text-tachyon-400",
  neutral: "bg-white/[0.05] border-white/10 text-ink-300",
};
