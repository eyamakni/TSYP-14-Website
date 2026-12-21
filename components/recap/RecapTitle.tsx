import type { CSSProperties } from "react";

/** One title style for every recap page: white lead words, gradient accent. */
export const RECAP_TITLE: CSSProperties = {
  fontSize: "clamp(36px, 5vw, 60px)",
  fontWeight: 800,
  letterSpacing: "-0.04em",
  lineHeight: 1.05,
  margin: 0,
  color: "#fff",
  fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
};

export const RECAP_ACCENT: CSSProperties = {
  background: "linear-gradient(135deg, #9b30ff 20%, #c084fc 80%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

export default function RecapTitle({
  lead,
  accent,
  align = "center",
  style,
}: {
  lead?: string;
  accent: string;
  align?: "center" | "left";
  style?: CSSProperties;
}) {
  return (
    <h1 style={{ ...RECAP_TITLE, textAlign: align, ...style }}>
      {lead && <>{lead} </>}
      <span style={RECAP_ACCENT}>{accent}</span>
    </h1>
  );
}
