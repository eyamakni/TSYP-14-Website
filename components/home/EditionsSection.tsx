"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./editions.module.css";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

type Edition = {
  id: string;
  title: string;
  year: string;
  host: string;
  date: string;
  participants: string;
  venue: string;
  website?: string;
};

const EDITIONS: Edition[] = [
  {
    id: "tsyp13",
    title: "TSYP 13",
    year: "2025",
    host: "IEEE ENIS SB",
    date: "22–24 December 2025",
    participants: "1200+ Participants",
    venue: "Medina Congress Center, Yasmine Hammamet",
    website: "https://2025-tsyp.ieee.tn/",
  },
  {
    id: "tsyp12",
    title: "TSYP 12",
    year: "2024",
    host: "IEEE ENET'COM SB",
    date: "22–24 December 2024",
    participants: "1200+ Participants",
    venue: "Medina Congress Center, Yasmine Hammamet",
    website: "https://2024-tsyp.ieee.tn/",
  },
  {
    id: "tsyp11",
    title: "TSYP 11",
    year: "2023",
    host: "IEEE ESSTHS SB",
    date: "18–20 December 2023",
    participants: "1200+ Participants",
    venue: "Medina Congress Center, Yasmine Hammamet",
    website: "https://2023-tsyp.ieee.tn/",
  },
  {
    id: "tsyp10",
    title: "TSYP X",
    year: "2022",
    host: "IEEE ESPRIT SB",
    date: "19–21 December 2022",
    participants: "1100+ Participants",
    venue: "El Mouradi Club Kantaoui, Sousse",
  },
  {
    id: "tsyp9",
    title: "TSYP 9.0",
    year: "2021",
    host: "IEEE ENIS SB",
    date: "20–22 December 2021",
    participants: "700+ Participants",
    venue: "Medina Congress Center, Yasmine Hammamet",
  },
  {
    id: "tsyp8",
    title: "TSYP 8.0",
    year: "2021",
    host: "IEEE ENIG SB",
    date: "14–16 March 2021",
    participants: "500+ Participants",
    venue: "Medina Congress Center, Yasmine Hammamet",
  },
  {
    id: "tsyp7",
    title: "TSYP 7.0",
    year: "2019",
    host: "IEEE ENIT SB",
    date: "16–18 December 2019",
    participants: "1200+ Participants",
    venue: "Medina Congress Center, Yasmine Hammamet",
  },
  {
    id: "tsyp6",
    title: "TSYP 6.0",
    year: "2018",
    host: "IEEE INSAT SB",
    date: "16–18 December 2018",
    participants: "1000+ Participants",
    venue: "Medina Congress Center, Yasmine Hammamet",
  },
  {
    id: "tsyp5",
    title: "TSYP 5.0",
    year: "2017",
    host: "IEEE ENIS SB",
    date: "17–19 December 2017",
    participants: "700+ Participants",
    venue: "El Mouradi Club Kantaoui, Sousse",
  },
  {
    id: "tsyp4",
    title: "TSYP 4.0",
    year: "2016",
    host: "IEEE ULT SB",
    date: "18–20 December 2016",
    participants: "500+ Participants",
    venue: "Medina Congress Center, Yasmine Hammamet",
  },
  {
    id: "tsbc3",
    title: "TSBC 3.0",
    year: "2015",
    host: "IEEE INSAT SB",
    date: "20–22 December 2015",
    participants: "280+ Participants",
    venue: "Tej Marhaba Hotel, Sousse",
  },
  {
    id: "tsbc2",
    title: "TSBC 2.0",
    year: "2014",
    host: "IEEE ENIS SB",
    date: "22–23 December 2014",
    participants: "200+ Participants",
    venue: "Sousse",
  },
  {
    id: "tsbc1",
    title: "TSBC 1.0",
    year: "2013",
    host: "Jointly by all SBs",
    date: "17–18 December 2013",
    participants: "100+ Participants",
    venue: "Kartago El Ksar, Sousse",
  },
];

function ExternalIcon() {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 17 17 7M10 7h7v7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg
      className={styles.arrowIcon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m15 18-6-6 6-6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      className={styles.arrowIcon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m9 18 6-6-6-6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const COUNT = EDITIONS.length;
const STEP = (2 * Math.PI) / COUNT;
const wrap = (n: number) => ((n % COUNT) + COUNT) % COUNT;

/**
 * The editions stand on a horizontal wheel seen slightly from above. The one
 * at the front is sharp; the others dim and blur as they go round the back.
 */
export default function EditionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  // pos and target count editions and are unbounded, so the wheel never rewinds.
  const wheel = useRef({ pos: 0, target: 0, frame: 0 });
  const drag = useRef({ on: false, moved: false, x: 0, from: 0, speed: 0 });
  const [front, setFront] = useState(0);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const radius = useCallback(
    () => Math.min((stageRef.current?.clientWidth ?? 1200) * 0.47, 760),
    []
  );

  const layout = useCallback(() => {
    const r = radius();
    const { pos } = wheel.current;
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const angle = (i - pos) * STEP;
      const near = (Math.cos(angle) + 1) / 2; // 1 at the front, 0 at the back
      const focus = Math.pow(near, 3);
      const x = Math.sin(angle) * r;
      const y = (near - 1) * 210;
      el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(0.36 + 0.64 * focus).toFixed(3)})`;
      el.style.filter =
        focus > 0.995
          ? "none"
          : `blur(${((1 - focus) * 5).toFixed(2)}px) brightness(${(0.22 + 0.78 * focus).toFixed(3)})`;
      el.style.zIndex = String(Math.round(near * 100));
    });
    setFront(wrap(Math.round(pos)));
  }, [radius]);

  const roll = useCallback(() => {
    const w = wheel.current;
    cancelAnimationFrame(w.frame);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      w.pos = w.target;
      layout();
      return;
    }
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      w.pos += (w.target - w.pos) * (1 - Math.exp(-6 * dt));
      if (Math.abs(w.target - w.pos) < 0.001) w.pos = w.target;
      layout();
      if (w.pos !== w.target || drag.current.on) w.frame = requestAnimationFrame(tick);
    };
    w.frame = requestAnimationFrame(tick);
  }, [layout]);

  const turn = useCallback(
    (by: number) => {
      wheel.current.target = Math.round(wheel.current.target) + by;
      roll();
    },
    [roll]
  );

  /** Bring edition i to the front the short way round. */
  const bring = (i: number) => {
    let by = wrap(i - Math.round(wheel.current.target));
    if (by > COUNT / 2) by -= COUNT;
    turn(by);
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const w = wheel.current;
    const sized = new ResizeObserver(layout);
    sized.observe(stage);

    // Sideways trackpad swipes turn the wheel; vertical scrolling is untouched.
    let settle: ReturnType<typeof setTimeout>;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      w.target += e.deltaX / 260;
      roll();
      clearTimeout(settle);
      settle = setTimeout(() => turn(0), 140);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      sized.disconnect();
      stage.removeEventListener("wheel", onWheel);
      clearTimeout(settle);
      cancelAnimationFrame(w.frame);
    };
  }, [layout, roll, turn]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { on: true, moved: false, x: e.clientX, from: wheel.current.target, speed: 0 };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.on) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 6) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const next = d.from - dx / (radius() * STEP);
    d.speed = d.speed * 0.6 + (next - wheel.current.target) * 0.4;
    wheel.current.target = next;
    roll();
  };

  const onPointerUp = () => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    if (!d.moved) return;
    // A flick carries on for an edition or two before settling.
    wheel.current.target += Math.max(-3, Math.min(3, d.speed * 8));
    turn(0);
  };

  return (
    <section id="previous-editions" ref={sectionRef} className={styles.section}>
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: 18 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.75, ease: EASE }}
      >
        <h2 className={styles.title}>
          <span className={styles.solidText}>Previous </span>
          <span className={styles.outlinedText}>Editions</span>
        </h2>
        <p className={styles.subtitle}>
          A continuous journey through the editions that shaped the TSYP legacy.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, ease: EASE, delay: 0.15 }}
      >
        <div
          ref={stageRef}
          className={styles.stage}
          role="group"
          aria-roledescription="carousel"
          aria-label="Previous editions"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") turn(1);
            else if (e.key === "ArrowLeft") turn(-1);
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            // The end of a drag is not a click.
            if (!drag.current.moved) return;
            drag.current.moved = false;
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <div className={styles.track} aria-hidden="true" />
          {EDITIONS.map((edition, i) => (
            <article
              key={edition.id}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className={i === front ? `${styles.item} ${styles.front}` : styles.item}
              aria-hidden={i !== front}
              onClick={() => {
                if (i !== front) bring(i);
              }}
            >
              <h3 className={styles.itemTitle}>{edition.title}</h3>
              <p className={styles.itemHost}>{edition.host}</p>
              <p className={styles.itemMeta}>
                {edition.date}
                <br />
                {edition.venue}
                <br />
                {edition.participants}
              </p>
              {edition.website && (
                <a
                  className={styles.itemLink}
                  href={edition.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={i === front ? 0 : -1}
                  onClick={(e) => {
                    if (i !== front) e.preventDefault();
                  }}
                >
                  Visit website
                  <ExternalIcon />
                </a>
              )}
            </article>
          ))}
        </div>

        <div className={styles.controls}>
          <button type="button" className={styles.arrowButton} onClick={() => turn(-1)} aria-label="Newer edition">
            <ArrowLeftIcon />
          </button>
          <span className={styles.year} aria-live="polite">
            {EDITIONS[front].year}
          </span>
          <button type="button" className={styles.arrowButton} onClick={() => turn(1)} aria-label="Older edition">
            <ArrowRightIcon />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
