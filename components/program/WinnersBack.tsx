import type { Challenge } from "@/app/program/challenges/challenges";
import type { ReactNode } from "react";
import type { Podium } from "@/app/recap/winners";

const MEDALS = [
  { label: "1st", color: "#facc15" },
  { label: "2nd", color: "#d4d4d8" },
  { label: "3rd", color: "#d97706" },
  { label: "4th", color: "#a78bfa" },
];

export default function WinnersBack({ challenge, winners, actions }: { challenge: Challenge; winners: Podium[]; actions?: ReactNode }) {
  return (
    <div
      className="flip-card-back"
      style={{
        background: "linear-gradient(145deg, rgba(30,10,60,0.97) 0%, rgba(10,4,25,0.99) 100%)",
        display: "flex",
        flexDirection: "column",
        padding: "20px 16px",
        gap: "10px",
      }}
    >
      <div style={{ fontSize: "max(8.5px, var(--min-text))", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(155,48,255,0.8)" }}>
        {winners.length > 3 ? "Winners" : "Top three"}
      </div>
      <div style={{ flexShrink: 0, fontSize: "12px", fontWeight: 700, color: "#fff", lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
        {challenge.name}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1, justifyContent: "center" }}>
        {winners.length === 0 ? (
          <div style={{ textAlign: "center", color: "rgba(255,255,255,0.45)", fontStyle: "italic", fontSize: "13px" }}>
            To be announced
          </div>
        ) : (
          winners.slice(0, 4).map((w, i) => {
            const medal = MEDALS[(w.place ?? i + 1) - 1];
            return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "6px 10px",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${medal.color}40`,
              }}
            >
              <span style={{ fontSize: "max(11px, var(--min-text))", fontWeight: 800, color: medal.color, minWidth: "26px" }}>{medal.label}</span>
              <span style={{ minWidth: 0, flex: 1 }}>
                <span style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#fff", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{w.team}</span>
              </span>
              {w.layer && <span style={{ flex: "none", fontSize: "max(10.5px, var(--min-text))", fontWeight: 600, color: "rgba(210,190,255,0.75)" }}>{w.layer.replace(" layer", "")}</span>}
            </div>
            );
          })
        )}
      </div>
      {actions}
    </div>
  );
}
