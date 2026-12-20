"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { colorOf, standOf, type Assignment } from "./types";
import s from "./repartition.module.css";

// The "disposition expo" plan, redrawn in SVG. Coordinates are those of the original 2048 x 1270 image.
const W = 2048;
const H = 1270;

const BOX_W = 132;
const BOX_H = 85;
const PAIR_GAP = 94; // top stand row -> bottom stand row
const COL_X = Array.from({ length: 9 }, (_, i) => 376 + i * 139.25); // centre of each column, left to right
const ROW_TOP = [258, 565, 872]; // y of the top stand row of Rangée 1, 2, 3

type Stand = { n: number; x: number; y: number };

// Rangée r: the top row runs 9..1 (+18 per rangée) left to right, the bottom row 18..10.
const STANDS: Stand[] = ROW_TOP.flatMap((top, r) =>
  COL_X.flatMap((cx, i) => [
    { n: r * 18 + 9 - i, x: cx - BOX_W / 2, y: top },
    { n: r * 18 + 18 - i, x: cx - BOX_W / 2, y: top + PAIR_GAP },
  ]),
);

const PILLAR_X = [241, 585, 929, 1273, 1617];
const PILLAR_Y = [204, 501, 808, 1105];
const PILLARS: [number, number][] = [
  ...PILLAR_Y.flatMap((y) => PILLAR_X.map((x) => [x, y] as [number, number])),
  [1843, 204],
  [1843, 352],
  [1843, 501],
];

const TOP_BOXES = [
  { x: 143, w: 245, label: "CTA2", ticks: false },
  { x: 388, w: 349, label: "Vers Souk", ticks: true },
  { x: 737, w: 307, label: "CTA1", ticks: false },
  { x: 1044, w: 430, label: "Diane · Sous-com. 5", ticks: false },
  { x: 1474, w: 369, label: "Vers Souk", ticks: true },
];

type Props = {
  assignments: Assignment[];
  selected: Assignment;
  /** When set, stands of other hotels fade. */
  dimHotel: string | null;
  onSelect: (a: Assignment) => void;
};

export default function HallMap({ assignments, selected, dimHotel, onSelect }: Props) {
  const [hover, setHover] = useState<number | null>(null);
  const [tip, setTip] = useState({ x: 0, y: 0 });

  const byStand = new Map<number, Assignment>();
  for (const a of assignments) {
    const n = standOf(a);
    if (n) byStand.set(n, a);
  }
  const hovered = hover !== null ? byStand.get(hover) : undefined;

  return (
    <div
      className={s.planWrap}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTip({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onMouseLeave={() => setHover(null)}
    >
      <svg
        className={s.plan}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Exposition plan with ${STANDS.length} stands`}
      >
        {/* Technical rooms along the top */}
        {TOP_BOXES.map((b) => (
          <g key={b.x}>
            <rect className={s.planRoom} x={b.x} y={28} width={b.w} height={107} />
            <text className={s.planLabel} x={b.x + b.w / 2} y={b.ticks ? 72 : 90} textAnchor="middle">
              {b.label}
            </text>
            {b.ticks &&
              Array.from({ length: 10 }, (_, i) => (
                <line
                  key={i}
                  className={s.planTick}
                  x1={b.x + 92 + i * 18.5}
                  x2={b.x + 92 + i * 18.5}
                  y1={91}
                  y2={122}
                />
              ))}
          </g>
        ))}

        {/* Walls */}
        <polyline className={s.planWall} points={`143,1130 143,158 1907,158`} />

        {/* Dashed zone, top right */}
        <rect className={s.planZone} x={1617} y={204} width={226} height={297} />

        {/* Local de sous-station */}
        <rect className={s.planRoom} x={143} y={1150} width={1619} height={90} />
        <text className={s.planLabel} x={952} y={1203} textAnchor="middle">
          Local sous-station 4
        </text>

        {/* Pillars */}
        {PILLARS.map(([x, y]) => (
          <rect key={`${x}-${y}`} className={s.planPillar} x={x - 15} y={y - 15} width={30} height={30} />
        ))}

        {/* Rangée labels and the line between the two stand rows */}
        {ROW_TOP.map((top, r) => (
          <g key={r}>
            <line className={s.planDivider} x1={308} x2={1560} y1={top + 89.5} y2={top + 89.5} />
            <text
              className={s.planSide}
              transform={`translate(287 ${top + 90}) rotate(-90)`}
              textAnchor="middle"
            >
              RANGÉE {r + 1}
            </text>
          </g>
        ))}

        {/* Street names */}
        <text className={s.planStreet} transform="translate(84 647) rotate(-90)" textAnchor="middle">
          PASSAGE DE CARTHAGE
        </text>
        <text className={s.planStreet} transform="translate(1999 643) rotate(90)" textAnchor="middle">
          RUE DE L&apos;ARC DE TRIOMPHE
        </text>
        <text className={s.planStreet} x={1730} y={1106}>
          EXPO I
        </text>

        {/* Stands */}
        {STANDS.map((st) => {
          const a = byStand.get(st.n);
          const isNew = standOf(selected) === st.n;
          return (
            <g
              key={st.n}
              className={`${s.stand} ${a ? s.taken : ""} ${isNew ? s.isNew : ""} ${a && dimHotel && a.hotel !== dimHotel ? s.dim : ""}`}
              onClick={() => a && onSelect(a)}
              onMouseEnter={() => setHover(st.n)}
              style={a ? ({ "--c": colorOf(a) } as CSSProperties) : undefined}
            >
              <rect x={st.x} y={st.y} width={BOX_W} height={BOX_H} rx={7} />
              <text x={st.x + BOX_W / 2} y={st.y + BOX_H / 2 + 14} textAnchor="middle">
                {st.n}
              </text>
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <div className={s.tooltip} style={{ left: tip.x + 14, top: tip.y + 14 }}>
          <strong>Stand {hover}</strong>
          <span>{hovered ? hovered.sb : "free"}</span>
        </div>
      )}
    </div>
  );
}
