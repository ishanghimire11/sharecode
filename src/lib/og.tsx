import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** The shared 1200×630 card used for link previews. */
export function ogCard({
  title,
  subtitle,
  tag,
  tagColor,
  code,
}: {
  title: string;
  subtitle?: string;
  tag?: string;
  tagColor?: string;
  code?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#0e0e10",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 600 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 48,
              height: 48,
              borderRadius: 10,
              background: "#f5f5f5",
              color: "#0e0e10",
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            {"</>"}
          </div>
          sharecode
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {tag && (
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 26, color: "#a1a1aa" }}>
              <div style={{ width: 16, height: 16, borderRadius: 999, background: tagColor ?? "#888" }} />
              {tag}
            </div>
          )}
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5 }}>
            {title.length > 60 ? title.slice(0, 57) + "…" : title}
          </div>
          {subtitle && (
            <div style={{ fontSize: 30, color: "#a1a1aa", lineHeight: 1.35 }}>
              {subtitle.length > 110 ? subtitle.slice(0, 107) + "…" : subtitle}
            </div>
          )}
        </div>

        {code ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              padding: "20px 24px",
              borderRadius: 14,
              border: "1px solid #27272a",
              background: "#17171a",
              color: "#d4d4d8",
              fontFamily: "monospace",
              fontSize: 22,
              lineHeight: 1.5,
            }}
          >
            {code
              .split("\n")
              .slice(0, 3)
              .map((line, i) => (
                <div key={i} style={{ display: "flex", whiteSpace: "pre" }}>
                  {line.length > 70 ? line.slice(0, 67) + "…" : line || " "}
                </div>
              ))}
          </div>
        ) : (
          <div style={{ display: "flex", fontSize: 26, color: "#71717a" }}>
            Save code snippets. Share them with a link.
          </div>
        )}
      </div>
    ),
    ogSize
  );
}
