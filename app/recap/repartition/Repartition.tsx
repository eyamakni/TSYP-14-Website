"use client";

import { useState, type CSSProperties } from "react";
import data from "../recap-data.json";
import HallMap from "./HallMap";
import { HOTEL_COLOR, colorOf, standOf, type Assignment } from "./types";
import RecapTitle from "@/components/recap/RecapTitle";
import s from "./repartition.module.css";

const CIRCLE: Assignment[] = data.circle;
const SEG = 360 / CIRCLE.length;
const R = 190;
const TOTAL = CIRCLE.reduce((n, a) => n + a.places, 0);
const STANDS_TAKEN = CIRCLE.filter((a) => a.booth).length;

// Fill order and capacity used for the draw (the rolling circle's config.json).
const HOTELS = [
  { name: "Diar Medina", capacity: 650 },
  { name: "TMK flora park", capacity: 150 },
  { name: "Mehari", capacity: 280 },
].map((h) => {
  const list = CIRCLE.filter((a) => a.hotel === h.name);
  return { ...h, color: HOTEL_COLOR[h.name], branches: list.length, used: list.reduce((n, a) => n + a.places, 0) };
});

// Rounded so the server and the browser print the same path.
const point = (deg: number, r = R) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(200 + r * Math.cos(a)).toFixed(2)} ${(200 + r * Math.sin(a)).toFixed(2)}`;
};
const tint = (c: string) => ({ "--c": c }) as CSSProperties;

export default function Repartition() {
  const [selected, setSelected] = useState<Assignment>(CIRCLE[0]);
  const [rotation, setRotation] = useState(-SEG / 2);
  const [hotel, setHotel] = useState<string | null>(null);
  const [hover, setHover] = useState<Assignment | null>(null);
  const [tip, setTip] = useState({ x: 0, y: 0 });

  // Bring the branch under the pointer, by the shortest way round.
  function select(a: Assignment) {
    const target = -(CIRCLE.indexOf(a) + 0.5) * SEG;
    setRotation((r) => r + ((((target - r) % 360) + 540) % 360) - 180);
    setSelected(a);
    if (hotel && a.hotel !== hotel) setHotel(null);
  }
  const step = (d: number) => select(CIRCLE[(CIRCLE.indexOf(selected) + d + CIRCLE.length) % CIRCLE.length]);

  const rows = hotel ? CIRCLE.filter((a) => a.hotel === hotel) : CIRCLE;
  const faded = (a: Assignment) => hotel !== null && a.hotel !== hotel;

  return (
    <main className={s.shell}>
      <div className={s.inner}>
        <header className={s.head}>
          <RecapTitle lead="Hotel & Booth" accent="Repartition" />
          <p className={s.intro}>
            Every student branch&apos;s hotel and exhibition stand came from the rolling circle, turn by turn. Spin through the
            wheel to see each branch&apos;s draw, filter by hotel, and find its stand on the exposition hall plan below.
          </p>
          <div className={s.stats}>
            <div><b>{CIRCLE.length}</b><span>student branches</span></div>
            <div><b>{TOTAL.toLocaleString("en-US")}</b><span>places assigned</span></div>
            <div><b>{STANDS_TAKEN}</b><span>stands assigned</span></div>
          </div>
        </header>

        <div className={s.grid}>
          <section className={s.wheelPanel} aria-label="Wheel">
            <div
              className={s.wheelWrap}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setTip({ x: e.clientX - r.left, y: e.clientY - r.top });
              }}
              onMouseLeave={() => setHover(null)}
            >
              <div className={s.pointer} aria-hidden />
              <svg className={s.wheel} viewBox="0 0 400 400" style={{ transform: `rotate(${rotation}deg)` }} aria-hidden>
                <defs>
                  <radialGradient id="hub" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#0d0a16" />
                    <stop offset="100%" stopColor="#0d0a16" />
                  </radialGradient>
                </defs>
                {CIRCLE.map((a, i) => {
                  const on = hover === a || selected === a;
                  const c = colorOf(a);
                  return (
                    <g key={a.turn} opacity={faded(a) ? 0.22 : 1}>
                      <path
                        d={`M200 200 L${point(i * SEG)} A${R} ${R} 0 0 1 ${point((i + 1) * SEG)} Z`}
                        fill={on ? c : i % 2 ? "#1a1528" : "#141022"}
                        fillOpacity={on ? 0.85 : 1}
                        stroke="#07050d"
                        strokeWidth={0.8}
                        onMouseEnter={() => setHover(a)}
                        onClick={() => select(a)}
                      />
                      {/* the hotel band around the rim */}
                      <path
                        d={`M${point(i * SEG + 0.4, 196)} A196 196 0 0 1 ${point((i + 1) * SEG - 0.4, 196)}`}
                        stroke={c}
                        strokeWidth={3}
                        strokeOpacity={0.8}
                        fill="none"
                        pointerEvents="none"
                      />
                    </g>
                  );
                })}
                {CIRCLE.map((a, i) => (
                  <g key={a.turn} transform={`rotate(${((i + 0.5) * SEG).toFixed(2)} 200 200)`} pointerEvents="none">
                    <text
                      transform="translate(200 84) rotate(-90)"
                      textAnchor="middle"
                      y={2.6}
                      fontSize={7.4}
                      fontWeight={selected === a ? 700 : 500}
                      fill={selected === a ? "#0b0817" : "#b8b2c8"}
                      opacity={faded(a) ? 0.3 : 1}
                    >
                      {a.sb.length > 24 ? `${a.sb.slice(0, 23)}…` : a.sb}
                    </text>
                  </g>
                ))}
                <circle cx={200} cy={200} r={50} fill="url(#hub)" stroke="#ffffff" strokeOpacity={0.14} strokeWidth={0.8} />
              </svg>
              <div className={s.hubText} aria-hidden>
                <span>Turn</span>
                <b>{selected.turn}</b>
              </div>
              {hover && (
                <div className={s.tooltip} style={{ left: tip.x + 14, top: tip.y + 14 }}>
                  <strong>{hover.sb}</strong>
                  <span>
                    {hover.places} places · {hover.hotel}
                  </span>
                </div>
              )}
            </div>
          </section>

          <div className={s.side}>
            <section className={s.result} style={tint(colorOf(selected))} aria-live="polite">
              <div className={s.resultTop}>
                <span className={s.eyebrow}>Turn {selected.turn} of {CIRCLE.length}</span>
                <span className={s.steps}>
                  <button onClick={() => step(-1)} aria-label="Previous branch">‹</button>
                  <button onClick={() => step(1)} aria-label="Next branch">›</button>
                </span>
              </div>
              <div className={s.resultName}>{selected.sb}</div>
              <div className={s.facts}>
                <div><b>{selected.places}</b><span>places</span></div>
                <div><b>{selected.booth ?? "–"}</b><span>stand</span></div>
                <div><b className={s.hotelName}>{selected.hotel}</b><span>hotel</span></div>
              </div>
            </section>

            <section className={s.hotels} aria-label="Hotels">
              {HOTELS.map((h) => (
                <button
                  key={h.name}
                  className={s.hotel}
                  style={tint(h.color)}
                  aria-pressed={hotel === h.name}
                  onClick={() => setHotel(hotel === h.name ? null : h.name)}
                >
                  <span className={s.hotelHead}>
                    <span className={s.dot} />
                    <strong>{h.name}</strong>
                    <span className={s.hotelCount}>{h.branches} SBs</span>
                  </span>
                  <span className={s.bar}>
                    <span className={s.barFill} style={{ width: `${Math.min(100, (100 * h.used) / h.capacity)}%` }} />
                  </span>
                  <span className={s.figures}>
                    <b>{h.used}</b> of {h.capacity} places
                  </span>
                </button>
              ))}
            </section>
          </div>
        </div>

        <section className={s.hall} aria-label="Exposition hall">
          <div className={s.hallHead}>
            <div>
              <div className={s.eyebrow}>Exposition hall</div>
              <h2 className={s.hallTitle}>
                {standOf(selected) ? (
                  <>
                    Stand {selected.booth} · {selected.sb}
                  </>
                ) : (
                  `${selected.sb} has no stand`
                )}
              </h2>
            </div>
            <a className={s.planLink} href="/venue/exhibition/">Full exhibition floor plan, with sponsor booths →</a>
            <div className={s.legend}>
              {HOTELS.map((h) => (
                <span key={h.name} style={tint(h.color)}>
                  <i className={s.dot} />
                  {h.name}
                </span>
              ))}
              <span>
                <i className={`${s.dot} ${s.free}`} />
                Free
              </span>
            </div>
          </div>
          <div className={s.planScroll}>
            <HallMap assignments={CIRCLE} selected={selected} dimHotel={hotel} onSelect={select} />
          </div>
        </section>

        <section className={s.list} aria-label="Assignments">
          <h2 className={s.listTitle}>{hotel ?? "All assignments"}</h2>
          <div className={s.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th>Turn</th>
                  <th>Student branch</th>
                  <th>Places</th>
                  <th>Stand</th>
                  <th>Hotel</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((a) => (
                  <tr key={a.turn} className={a === selected ? s.rowOn : undefined} onClick={() => select(a)}>
                    <td className={s.num}>{a.turn}</td>
                    <td>
                      <button className={s.sbBtn}>{a.sb}</button>
                    </td>
                    <td>{a.places}</td>
                    <td>{a.booth ?? "–"}</td>
                    <td>
                      <span className={s.chip} style={tint(colorOf(a))}>
                        <i className={s.dot} />
                        {a.hotel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
