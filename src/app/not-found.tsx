import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[700px] flex-col items-center justify-center px-6 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/12 bg-white/[0.03]">
        <Compass className="h-5 w-5 text-ink-300" />
      </span>
      <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-ink-500">404 · off the manifold</div>
      <h1 className="display mt-4 text-[clamp(2rem,5vw,3.2rem)] text-white">
        This coordinate does not exist.
      </h1>
      <p className="mt-4 max-w-md text-[14px] leading-relaxed text-ink-400">
        The page you asked for is not in this universe. It may have been a chapter id that changed, or a link that
        escaped.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <Link href="/learn" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[13px] font-semibold text-ink-950">
          Open the knowledge tree
        </Link>
        <Link href="/" className="inline-flex h-11 items-center gap-2 rounded-full border border-white/12 px-6 text-[13px] text-ink-200 hover:border-white/25">
          <ArrowLeft className="h-3.5 w-3.5" /> Home
        </Link>
      </div>
    </div>
  );
}
