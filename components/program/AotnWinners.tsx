import Link from "next/link";

/** AOTN, "Architects of the Noosphere", ran apart from the society challenges: a podium of its own. */
const PODIUM = [
  { place: "2nd", team: "INSAT", color: "#d4d4d8", height: 120 },
  { place: "1st", team: "SMU", color: "#facc15", height: 168 },
  { place: "3rd", team: "TBS", color: "#d97706", height: 92 },
];

export default function AotnWinners({ showLink = true }: { showLink?: boolean }) {
  return (
    <section style={{ padding: "48px 24px 0" }} aria-labelledby="aotn-winners">
      <div
        style={{
          maxWidth: "1060px",
          margin: "0 auto",
          padding: "36px 32px 0",
          borderRadius: "24px",
          border: "1px solid rgba(155,48,255,0.28)",
          background: "linear-gradient(160deg, rgba(30,10,60,0.75) 0%, rgba(8,3,20,0.9) 70%)",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.1fr)",
          gap: "32px",
          alignItems: "end",
          overflow: "hidden",
        }}
        className="aotn-winners"
      >
        <div style={{ paddingBottom: "36px", alignSelf: "center" }}>
          <h2 id="aotn-winners" style={{ margin: "0 0 14px", fontSize: "clamp(28px, 3.4vw, 40px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", color: "#fff" }}>
            Architects of the Noosphere
          </h2>
          <p style={{ fontSize: "15px", lineHeight: 1.65, color: "rgba(220,215,240,0.75)", maxWidth: "420px" }}>
            The congress-wide competition of TSYP 14, held apart from the society challenges, where student branches
            competed to best carry the spirit of the Noosphere.
          </p>
          {showLink && <Link href="/program/aotn" style={{ display: "inline-block", marginTop: "16px", fontSize: "14px", fontWeight: 600, color: "#d2beff" }}>
            About AOTN →
          </Link>}
        </div>

        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", alignItems: "end" }}>
          {PODIUM.map((p) => (
            <li key={p.place} style={{ display: "grid", justifyItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "clamp(18px, 2.2vw, 24px)", fontWeight: 800, color: "#fff", textAlign: "center" }}>{p.team}</span>
              <span
                style={{
                  width: "100%",
                  height: `${p.height}px`,
                  borderRadius: "14px 14px 0 0",
                  border: `1px solid ${p.color}55`,
                  borderBottom: 0,
                  background: `linear-gradient(180deg, ${p.color}26, ${p.color}08)`,
                  display: "grid",
                  placeItems: "start center",
                  paddingTop: "14px",
                  fontSize: "15px",
                  fontWeight: 800,
                  color: p.color,
                }}
              >
                {p.place}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <style>{`
        @media (max-width: 760px) {
          .aotn-winners { grid-template-columns: 1fr !important; padding: 28px 20px 0 !important; }
        }
      `}</style>
    </section>
  );
}
