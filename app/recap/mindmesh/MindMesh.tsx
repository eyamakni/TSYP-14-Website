"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import data from "../recap-data.json";
import type { Focus } from "./Mesh";
import { RECAP_TITLE, RECAP_ACCENT } from "@/components/recap/RecapTitle";
import s from "./mindmesh.module.css";

const Mesh = dynamic(() => import("./Mesh"), { ssr: false, loading: () => <div className={s.sky} /> });

const m = data.mindmesh;
const fmt = (n: number) => n.toLocaleString("en-US");

export default function MindMesh() {
  const [picked, setPicked] = useState<{ key: string; focus: Focus }>({ key: "", focus: null });

  function pick(key: string, focus: Focus) {
    setPicked(picked.key === key ? { key: "", focus: null } : { key, focus });
    // Stacked layout: bring the sky back into view.
    if (window.matchMedia("(max-width: 860px)").matches) document.getElementById("mesh")?.scrollIntoView({ behavior: "smooth" });
  }
  const row = (key: string, name: React.ReactNode, count: number, unit: string, focus: Focus, meta?: string) => (
    <li key={key}>
      <button className={s.row} aria-pressed={picked.key === key} onClick={() => pick(key, focus)}>
        <span className={s.who}>
          <span className={s.name}>{name}</span>
          {meta && <span className={s.meta}>{meta}</span>}
        </span>
        <span className={s.score}>
          {fmt(count)}
          <small>{unit}</small>
        </span>
      </button>
    </li>
  );

  return (
    <main className={s.page}>
      <section className={s.stage} id="mesh">
        <Mesh focus={picked.focus} />
        <div id="mesh-hud" className={s.hud}>
          <h1 className={s.brand} style={{ ...RECAP_TITLE, margin: undefined }}>
            Mind<span style={RECAP_ACCENT}>Mesh</span>
          </h1>
        </div>
        {/* Bottom left of the first screen; it scrolls away with the globe. */}
        <div className={s.stat}>
          <div className={s.statBig}>{fmt(m.connections)}</div>
          <div className={s.statLabel}>connections</div>
        </div>
      </section>

      <aside id="mesh-results" className={s.board} aria-label="Results">
        <section>
          <h2 className={s.heading}>Top players</h2>
          <ol>{m.people.map((p, i) => row(`p${i}`, p.name, p.n, "connections", { kind: "person", star: p.star, label: p.name }, p.sb))}</ol>
        </section>
        <section>
          <h2 className={s.heading}>Top student branch</h2>
          <ol>{row("sb", m.topSb.sb, m.topSb.n, "connections", { kind: "branch", sb: m.topSb.sb })}</ol>
        </section>
        <section>
          <h2 className={s.heading}>Most interconnected branches</h2>
          <ol>{m.bonds.map((b, i) => row(`b${i}`, <>{b.a} <span className={s.amp}>&amp;</span> {b.b}</>, b.n, "links", { kind: "pair", a: b.a, b: b.b }))}</ol>
        </section>
      </aside>

      <section className={s.about} aria-labelledby="about-mindmesh">
        <h2 id="about-mindmesh">About the challenge</h2>
        <p>
          MindMesh was the surprise challenge of TSYP 14, built around the congress theme, the Noosphere: the sphere of
          human thought around the Earth. Every attendee was a point of light on a shared globe, grouped with their student
          branch, and wrote one question when they first logged in.
        </p>
        <p>
          To connect with someone, you scanned their badge and answered their question. Each answer drew a lightning arc
          between your two stars, live on both phones, and over the three days those links wove the mesh you see above. The
          players with the most connections, and the branches that reached out the most, won.
        </p>
      </section>
    </main>
  );
}
