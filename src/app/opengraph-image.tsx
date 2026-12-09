import { ImageResponse } from "next/og";

export const alt = "Physics Infinity — from Class 10 to IPhO";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Required for `output: "export"`: the OG image must be generated at build time.
export const dynamic = "force-static";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(900px 500px at 15% 0%, #16203d 0%, #05060a 62%), radial-gradient(700px 400px at 100% 100%, #1a1430 0%, transparent 70%)",
          color: "#e9eefb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 14,
              border: "1px solid rgba(255,255,255,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
            }}
          >
            ∞
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 22, fontWeight: 600 }}>Physics Infinity</span>
            <span style={{ fontSize: 13, letterSpacing: 4, color: "#7e8bb0" }}>CLASS 10 → IPhO</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            One knowledge tree.
          </span>
          <span style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2, color: "#8fb2ff" }}>
            Twelve stages per chapter.
          </span>
          <span style={{ fontSize: 24, color: "#96a2c0", marginTop: 22, maxWidth: 900 }}>
            61 chapters · 52,000+ graded problems · ten simulations · free books · a Socratic tutor that never
            gives the answer
          </span>
        </div>

        <div style={{ display: "flex", gap: 14, fontSize: 17, color: "#7e8bb0" }}>
          {["Boards", "JEE Main", "JEE Advanced", "NSEP", "INPhO", "APhO", "IPhO"].map((t) => (
            <span
              key={t}
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#c2cbe4",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
