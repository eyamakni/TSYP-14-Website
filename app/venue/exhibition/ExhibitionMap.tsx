"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import styles from "./exhibition.module.css";
import {
  BOOTHS,
  DOORS,
  KINDS,
  ROW_LABELS,
  STARTUPS_LABEL,
  STARTUPS_COUNT,
  VIEWBOX,
  ZONES,
  type Booth,
  type BoothKind,
} from "./booths";

/** A stand can span several cells (IIT, the two RAS tables): they share a key. */
const keyOf = (b: Booth) => `${b.kind}:${b.name}`;

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

const matches = (b: Booth, q: string) =>
  !q ||
  norm(b.name).includes(q) ||
  (b.full !== undefined && norm(b.full).includes(q)) ||
  (b.num !== undefined && String(b.num) === q);

/** Split a long name over two lines at the space nearest the middle. */
function labelLines(name: string, width: number) {
  if (name.length <= 6 || !name.includes(" ") || width > 90) return [name];
  const spaces = [...name.matchAll(/ /g)].map((m) => m.index!);
  const cut = spaces.reduce((best, i) =>
    Math.abs(i - name.length / 2) < Math.abs(best - name.length / 2) ? i : best,
  );
  return [name.slice(0, cut), name.slice(cut + 1)];
}

function BoothShape({
  booth,
  state,
  onSelect,
  onHover,
}: {
  booth: Booth;
  state: "idle" | "dim" | "selected";
  onSelect: () => void;
  onHover: (on: boolean) => void;
}) {
  const lines = labelLines(booth.name, booth.w);
  const longest = Math.max(...lines.map((l) => l.length));
  const size = Math.min(
    12,
    (booth.w - 10) / (longest * 0.68),
    (booth.h - 6) / (lines.length * 1.18),
  );
  const cx = booth.x + booth.w / 2;
  const cy = booth.y + booth.h / 2 + (booth.num !== undefined ? 2 : 0);
  const label = [
    booth.num !== undefined && `Stand ${booth.num}`,
    booth.full ?? booth.name,
    booth.area,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <g
      className={[
        styles.booth,
        styles[booth.kind],
        state === "dim" && styles.boothDim,
        state === "selected" && styles.boothSelected,
      ]
        .filter(Boolean)
        .join(" ")}
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={state === "selected"}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      onPointerEnter={() => onHover(true)}
      onPointerLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
    >
      <rect
        x={booth.x}
        y={booth.y}
        width={booth.w}
        height={booth.h}
        rx={5}
        className={booth.table ? styles.boothTable : undefined}
      />
      {booth.num !== undefined && (
        <text x={booth.x + 4} y={booth.y + 7} className={styles.boothNum}>
          {booth.num}
        </text>
      )}
      <text
        x={cx}
        y={cy - ((lines.length - 1) * size * 1.1) / 2}
        className={styles.boothLabel}
        fontSize={size}
      >
        {lines.map((line, i) => (
          <tspan key={i} x={cx} dy={i === 0 ? 0 : size * 1.1}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

/** Halls, corridors and labels: a diagram, not to scale. */
function Plan() {
  const { north, avenue, restos, expo2, carthage, expo1, arc } = ZONES;
  const vLabel = (zone: { x: number; y: number; w: number; h: number }, text: string) => {
    const x = zone.x + zone.w / 2;
    const y = zone.y + zone.h / 2;
    return (
      <text x={x} y={y} transform={`rotate(-90 ${x} ${y})`} className={styles.corridorLabel}>
        {text}
      </text>
    );
  };

  return (
    <g aria-hidden="true">
      <defs>
        <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" className={styles.hatchLine} />
        </pattern>
      </defs>

      {/* North wall and the avenue in front of it */}
      <line
        x1={north.x}
        x2={north.x + north.w}
        y1={north.y - 6}
        y2={north.y - 6}
        className={styles.wall}
      />
      <rect x={north.x} y={avenue.y} width={north.w} height={avenue.h} rx={8} className={styles.corridor} />
      <text x={VIEWBOX.w / 2} y={avenue.y + avenue.h / 2} className={styles.corridorText}>
        Passage · Avenue Jules César
      </text>

      {DOORS.map((d) => (
        <g key={d.x}>
          <rect x={d.x} y={d.y} width={d.w} height={d.h} rx={5} className={styles.door} />
          <text x={d.x + d.w / 2} y={d.y + d.h / 2} className={styles.doorLabel}>
            Door
          </text>
        </g>
      ))}

      {/* Restaurants · Expo 2 · Carthage corridor · Expo 1 · Arc de Triomphe */}
      <rect x={restos.x} y={restos.y} width={restos.w} height={restos.h} rx={14} fill="url(#hatch)" className={styles.restos} />
      {vLabel(restos, "Restaurants")}

      <rect x={expo2.x} y={expo2.y} width={expo2.w} height={expo2.h} rx={14} className={styles.hall} />
      <text x={expo2.x + expo2.w / 2} y={expo2.y + expo2.h - 36} className={styles.hallLabel}>
        Expo 2
      </text>
      <text x={STARTUPS_LABEL.x} y={STARTUPS_LABEL.y} className={styles.hallMeta}>
        Startups · {STARTUPS_COUNT} desks
      </text>

      <rect x={carthage.x} y={carthage.y} width={carthage.w} height={carthage.h} rx={10} className={styles.corridor} />
      {vLabel(carthage, "Passage Carthage")}

      <rect x={expo1.x} y={expo1.y} width={expo1.w} height={expo1.h} rx={14} className={styles.hall} />
      <text x={expo1.x + expo1.w - 90} y={expo1.y + expo1.h - 28} className={styles.hallLabel}>
        Expo 1
      </text>

      <rect x={arc.x} y={arc.y} width={arc.w} height={arc.h} rx={10} className={styles.corridor} />
      {vLabel(arc, "Rue de l'Arc de Triomphe")}

      {ROW_LABELS.map((r) => (
        <text key={r.label} x={r.x} y={r.y} className={styles.rowLabel}>
          {r.label}
        </text>
      ))}
    </g>
  );
}

export default function ExhibitionMap() {
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [kinds, setKinds] = useState<Set<BoothKind>>(new Set());
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const q = norm(query);
  const isActive = (b: Booth) => (kinds.size === 0 || kinds.has(b.kind)) && matches(b, q);
  const filtering = q !== "" || kinds.size > 0;

  /** On narrow screens the plan scrolls sideways: bring a spot of it into view. */
  const scrollPlanTo = (x: number, smooth = true) => {
    const el = scrollRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({
      left: (x / VIEWBOX.w) * el.scrollWidth - el.clientWidth / 2,
      behavior: smooth && !reduceMotion ? "smooth" : "auto",
    });
  };

  // Open on Expo 1, where most booths are
  useEffect(() => {
    scrollPlanTo(ZONES.expo1.x + ZONES.expo1.w / 2, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** One list entry per stand, grouped by kind. */
  const groups = useMemo(() => {
    const byKey = new Map<string, Booth[]>();
    for (const b of BOOTHS) byKey.set(keyOf(b), [...(byKey.get(keyOf(b)) ?? []), b]);
    return KINDS.map((k) => ({
      ...k,
      stands: [...byKey.entries()]
        .filter(([, bs]) => bs[0].kind === k.id)
        .map(([key, bs]) => ({ key, booths: bs }))
        .sort((a, b) =>
          k.id === "branch"
            ? (a.booths[0].num ?? 0) - (b.booths[0].num ?? 0)
            : a.booths[0].name.localeCompare(b.booths[0].name),
        ),
    }));
  }, []);

  const select = (key: string | null, scrollToMap = false) => {
    if (key === null || key === selected) {
      setSelected(null);
      return;
    }
    setSelected(key);
    const first = BOOTHS.find((b) => keyOf(b) === key)!;
    scrollPlanTo(first.x + first.w / 2);
    if (scrollToMap)
      mapRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  };

  const toggleKind = (kind: BoothKind) =>
    setKinds((prev) => {
      const next = new Set(prev);
      if (next.has(kind)) next.delete(kind);
      else next.add(kind);
      return next;
    });

  const onSearch = (value: string) => {
    setQuery(value);
    const v = norm(value);
    const found = BOOTHS.filter((b) => matches(b, v));
    // One stand found, or one whose name is exactly what was typed ("ENIS", not "ENISo")
    const exact = found.filter((b) => norm(b.name) === v || String(b.num) === v);
    const pick = new Set(found.map(keyOf)).size === 1 ? found : exact;
    if (v && pick.length > 0 && new Set(pick.map(keyOf)).size === 1) {
      setSelected(keyOf(pick[0]));
      scrollPlanTo(pick[0].x + pick[0].w / 2);
    } else {
      setSelected(null);
    }
  };

  const shownKey = hovered ?? selected;
  const shown = shownKey ? BOOTHS.filter((b) => keyOf(b) === shownKey) : [];
  const noResults = groups.every((g) => !g.stands.some(({ booths }) => booths.some(isActive)));

  return (
    <div className={styles.explorer}>
      <div className={styles.toolbar}>
        <label className={styles.search}>
          <span className={styles.srOnly}>Find a booth</span>
          <SearchIcon />
          <input
            type="search"
            placeholder="Find a booth: ENIS, IIT, WIE, stand 22…"
            value={query}
            onChange={(e) => onSearch(e.target.value)}
          />
        </label>

        <div className={styles.filters} role="group" aria-label="Show booth types">
          {KINDS.map((k) => (
            <button
              key={k.id}
              type="button"
              className={`${styles.filter} ${styles[k.id]}`}
              aria-pressed={kinds.has(k.id)}
              onClick={() => toggleKind(k.id)}
            >
              <span className={styles.swatch} aria-hidden="true" />
              {k.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.mapCard} ref={mapRef}>
        <div className={styles.mapScroll} ref={scrollRef}>
          <svg
            className={styles.map}
            viewBox={`${VIEWBOX.x} ${VIEWBOX.y} ${VIEWBOX.w} ${VIEWBOX.h}`}
            role="group"
            aria-label="Exhibition floor plan"
          >
            <Plan />
            {BOOTHS.map((b) => (
              <BoothShape
                key={b.id}
                booth={b}
                state={
                  selected === keyOf(b)
                    ? "selected"
                    : (filtering && !isActive(b)) || (selected && !filtering)
                      ? "dim"
                      : "idle"
                }
                onSelect={() => select(keyOf(b))}
                onHover={(on) => setHovered(on ? keyOf(b) : null)}
              />
            ))}
          </svg>
        </div>

        <div className={styles.details} aria-live="polite">
          {shown.length > 0 ? (
            <>
              <span className={`${styles.detailsSwatch} ${styles[shown[0].kind]}`} aria-hidden="true" />
              <div className={styles.detailsText}>
                <strong>{shown[0].full ?? shown[0].name}</strong>
                <span>
                  {[
                    KINDS.find((k) => k.id === shown[0].kind)?.label,
                    [...new Set(shown.map((b) => b.area))].join(" · "),
                    shown.some((b) => b.num !== undefined) &&
                      `Stand ${shown
                        .filter((b) => b.num !== undefined)
                        .map((b) => b.num)
                        .join(", ")}`,
                    shown.length > 1 && `${shown.length} ${shown[0].table ? "tables" : "spaces"}`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </div>
              {selected && (
                <button type="button" className={styles.clear} onClick={() => select(null)}>
                  Clear
                </button>
              )}
            </>
          ) : (
            <span className={styles.hint}>Tap a booth, or search for one, to see who is there.</span>
          )}
        </div>
      </div>

      <div className={styles.directory}>
        {groups.map((g) => {
          const stands = g.stands.filter(({ booths }) => booths.some(isActive));
          if (stands.length === 0) return null;
          return (
            <section key={g.id} className={`${styles.group} ${styles[`group-${g.id}`]}`}>
              <h3 className={`${styles.groupTitle} ${styles[g.id]}`}>
                <span className={styles.swatch} aria-hidden="true" />
                {g.label}
                <span className={styles.groupCount}>{stands.length}</span>
              </h3>
              <ul className={styles.standList}>
                {stands.map(({ key, booths }) => (
                  <li key={key}>
                    <button
                      type="button"
                      className={styles.stand}
                      aria-pressed={selected === key}
                      onClick={() => select(key, true)}
                    >
                      {booths[0].num !== undefined && (
                        <span className={styles.standNum}>{booths[0].num}</span>
                      )}
                      {g.id === "ieee" && (
                        <span className={styles.standCode}>{booths[0].name}</span>
                      )}
                      <span className={styles.standName}>
                        {g.id === "ieee"
                          ? (booths[0].full?.replace(/^IEEE (Tunisia )?/, "") ?? booths[0].name)
                          : (booths[0].full ?? booths[0].name)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        {noResults && <p className={styles.empty}>No booth matches “{query}”.</p>}
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
