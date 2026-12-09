import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FlaskConical, Move3d, Activity } from "lucide-react";
import { SIMS } from "@/data/sims";
import { SectionLabel, Card, TONE_TEXT } from "@/components/ui/Primitives";
import { chapter as getChapter } from "@/data/curriculum";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Simulations",
  description: "Ten interactive physics labs — projectiles, oscillators, wave superposition, interference, orbits, fields, lenses, kinetic theory and relativistic time dilation.",
};

export default function SimsPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Interactive laboratory</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        Physics you can push around.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        Ten real-time simulations, each built around one idea that is hard to believe until you see it.
        Change a variable, predict the outcome, then move the slider.
      </p>

      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SIMS.map((s, i) => {
          const ch = getChapter(s.chapterIds[0]);
          return (
            <Link key={s.slug} href={`/simulations/${s.slug}`} className="group">
              <Card hover className="h-full overflow-hidden">
                <div className={cn("relative flex h-32 items-center justify-center border-b border-white/8 bg-gradient-to-br from-white/[0.06] to-transparent")}>
                  <div className="absolute inset-0 grid-bg opacity-25" />
                  <Preview slug={s.slug} hue={s.hue} />
                  <span className="absolute left-3 top-3 font-mono text-[10px] text-ink-500">LAB {String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[14px] font-medium text-white">{s.title}</h3>
                    <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-500 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-200" />
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-ink-400">{s.blurb}</p>
                  <div className="mt-3 flex items-center gap-2 text-[10.5px]">
                    <span className={cn("font-mono", TONE_TEXT[s.hue])}>{s.tags[0]}</span>
                    {ch && (
                      <>
                        <span className="text-ink-600">·</span>
                        <span className="truncate text-ink-500">{ch.title}</span>
                      </>
                    )}
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="mt-14 grid gap-3 sm:grid-cols-3">
        {[
          { icon: Move3d, t: "Real physics, not animation", d: "Every frame integrates actual equations of motion — what you see is what the maths says." },
          { icon: Activity, t: "Live readouts", d: "Numeric panels update with the simulation so you can connect a formula to a moving picture." },
          { icon: FlaskConical, t: "Lab prompts", d: "Each sim comes with a chapter link and a question to answer before you leave it." },
        ].map(({ icon: Icon, t, d }) => (
          <Card key={t} className="p-5">
            <Icon className="h-4 w-4 text-ink-300" />
            <div className="mt-3 text-[12.5px] font-medium text-white">{t}</div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-400">{d}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Preview({ slug, hue }: { slug: string; hue: string }) {
  const color =
    hue === "plasma" ? "#5b8dff" : hue === "photon" ? "#f7b955" : hue === "gluon" ? "#4edbb0" : hue === "quark" ? "#bf7dff" : "#ff7d9d";
  const paths: Record<string, React.ReactNode> = {
    projectile: <path d="M20 90 Q70 10 150 90" stroke={color} strokeWidth="2" fill="none" strokeDasharray="4 4" />,
    shm: <path d="M20 60 q12 -26 24 0 t24 0 t24 0 t24 0 t24 0" stroke={color} strokeWidth="2" fill="none" />,
    waves: (
      <>
        <path d="M10 50 q10 -18 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke={color} strokeWidth="1.6" fill="none" />
        <path d="M10 60 q10 -14 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#4edbb0" strokeWidth="1.4" fill="none" opacity="0.6" />
      </>
    ),
    ydse: (
      <>
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={20 + i * 16} y={20} width={i % 2 ? 7 : 3} height={60} fill={color} opacity={i % 2 ? 0.75 : 0.18} />
        ))}
      </>
    ),
    pendulum: (
      <>
        <line x1="80" y1="20" x2="110" y2="82" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <circle cx="110" cy="82" r="7" fill={color} />
      </>
    ),
    orbit: (
      <>
        <ellipse cx="80" cy="60" rx="52" ry="24" stroke={color} strokeWidth="1.3" fill="none" opacity="0.6" />
        <circle cx="80" cy="60" r="5" fill="#f7b955" />
        <circle cx="132" cy="60" r="3" fill="#fff" />
      </>
    ),
    field: (
      <>
        <circle cx="56" cy="60" r="7" fill="#f7b955" opacity="0.8" />
        <circle cx="104" cy="60" r="7" fill="#5b8dff" opacity="0.8" />
        {Array.from({ length: 5 }).map((_, i) => (
          <path key={i} d={`M58 ${60 + (i - 2) * 9} Q80 ${60 + (i - 2) * 16} 102 ${60 + (i - 2) * 9}`} stroke={color} strokeWidth="1" fill="none" opacity="0.5" />
        ))}
      </>
    ),
    lens: (
      <>
        <ellipse cx="80" cy="60" rx="9" ry="38" stroke="#4edbb0" strokeWidth="1.6" fill="none" />
        <line x1="10" y1="60" x2="150" y2="60" stroke="rgba(255,255,255,0.2)" />
        <line x1="30" y1="30" x2="140" y2="88" stroke={color} strokeWidth="1" strokeDasharray="3 3" />
        <line x1="30" y1="30" x2="80" y2="60" stroke={color} strokeWidth="1" />
      </>
    ),
    gas: (
      <>
        <rect x="20" y="20" width="120" height="70" stroke="rgba(255,255,255,0.25)" fill="none" />
        {Array.from({ length: 16 }).map((_, i) => (
          <circle key={i} cx={28 + ((i * 37) % 104)} cy={26 + ((i * 53) % 58)} r="2" fill={color} />
        ))}
      </>
    ),
    relativity: (
      <>
        <rect x="26" y="26" width="30" height="68" stroke="rgba(255,255,255,0.3)" fill="none" />
        <rect x="96" y="26" width="30" height="68" stroke={color} strokeWidth="1.5" fill="none" />
        <path d="M41 30 L56 56 L41 90" stroke="#f7b955" strokeWidth="1.5" fill="none" />
        <path d="M111 30 L126 56 L111 90" stroke={color} strokeWidth="1.5" fill="none" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 160 120" className="relative h-full w-full max-w-[220px]">
      {paths[slug] ?? null}
    </svg>
  );
}
