"use client";

import katex from "katex";
import { useMemo } from "react";
import { cn } from "@/lib/cn";

export function Tex({
  children,
  block = false,
  className,
}: {
  children: string;
  block?: boolean;
  className?: string;
}) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(children, {
        displayMode: block,
        throwOnError: false,
        strict: "ignore",
        trust: true,
      });
    } catch {
      return children;
    }
  }, [children, block]);

  return (
    <span
      className={cn(block ? "block my-3 overflow-x-auto" : "inline-block align-middle", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Renders a string with $...$ and $$...$$ segments as math. */
export function RichTex({ text, className }: { text: string; className?: string }) {
  const parts = useMemo(() => splitMath(text), [text]);
  return (
    <span className={className}>
      {parts.map((p, i) =>
        p.math ? (
          <Tex key={i} block={p.display}>
            {p.content}
          </Tex>
        ) : (
          <span key={i}>{p.content}</span>
        ),
      )}
    </span>
  );
}

function splitMath(text: string): Array<{ math: boolean; display: boolean; content: string }> {
  const out: Array<{ math: boolean; display: boolean; content: string }> = [];
  const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ math: false, display: false, content: text.slice(last, m.index) });
    if (m[1] != null) out.push({ math: true, display: true, content: m[1] });
    else out.push({ math: true, display: false, content: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ math: false, display: false, content: text.slice(last) });
  return out;
}
