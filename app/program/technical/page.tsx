"use client";

import { useRef, useState, type ReactNode, type RefObject } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import styles from "./technical.module.css";
import {
  PROGRAM_DAYS,
  SESSIONS_TITLE,
  categoryOf,
  groupByVenue,
  type CategoryId,
  type RoomGroup,
  type ProgramDetail,
  type Session,
  type VenueGroup,
} from "./program";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const TONE_CLASS: Record<CategoryId, string> = {
  aotn: styles.toneAotn,
  workshop: styles.toneWorkshop,
  talk: styles.toneTalk,
  forum: styles.toneForum,
  challenge: styles.toneChallenge,
  visit: styles.toneVisit,
};

type Slot = { time: string; sessions: Session[] };
type View = "time" | "room";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** "7:30 PM" → minutes since midnight. */
const toMinutes = (t: string) => {
  const [, h, m, ampm] = t.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i) ?? [];
  if (!h) return NaN;
  return ((+h % 12) + (ampm.toUpperCase() === "PM" ? 12 : 0)) * 60 + +m;
};

/** "4:00 PM – 4:30 PM" → "30 min", "12:30 PM – 2:00 PM" → "1 h 30 min". */
const durationLabel = (range: string) => {
  const [start, end] = range.split("–").map(toMinutes);
  if (Number.isNaN(start) || Number.isNaN(end)) return null;
  const mins = (end - start + 24 * 60) % (24 * 60);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return [h && `${h} h`, m && `${m} min`].filter(Boolean).join(" ");
};

const isMeal = (title: string) => /breakfast|lunch|dinner/i.test(title);

/* ---------- Icons ---------- */

function CalendarIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3v12m0 0-5-5m5 5 5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CupIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2m4-2v2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MealIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7a2 2 0 0 1-2 2M8 3v6m9 12V3c-2 1.5-3 4-3 7v3h3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 5v14m0 0-6-6m6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- Session ---------- */

function SessionBody({ session, showTime = true }: { session: Session; showTime?: boolean }) {
  return (
    <article className={`${styles.session} ${TONE_CLASS[categoryOf(session.tag)]}`}>
      <span className={styles.tag}>
        <span className={styles.dot} />
        {session.tag}
        {showTime && session.time && (
          <span className={styles.sessionTime}>{session.time}</span>
        )}
      </span>

      <p className={styles.sessionTitle}>{session.title}</p>

      {session.speaker && <p className={styles.speaker}>{session.speaker}</p>}

      {!!session.parts?.length && (
        <ol className={styles.parts}>
          {session.parts.map((part, i) => (
            <li key={`${part.title}-${i}`} className={styles.part}>
              {part.time && <span className={styles.partTime}>{part.time}</span>}
              <span className={styles.partTitle}>{part.title}</span>
              {part.speaker && <span className={styles.speaker}>{part.speaker}</span>}
            </li>
          ))}
        </ol>
      )}
    </article>
  );
}

/* ---------- Venue → bloc → room ---------- */

function VenueSection<T>({
  venue,
  layout,
  renderRoom,
}: {
  venue: VenueGroup<T>;
  layout: "rows" | "cards";
  renderRoom: (room: RoomGroup<T>) => ReactNode;
}) {
  return (
    <section className={styles.venue}>
      <header className={styles.venueHeader}>
        <h4 className={styles.venueName}>
          <PinIcon />
          {venue.name}
        </h4>
        <span className={styles.venueCount}>{plural(venue.count, "session")}</span>
      </header>

      {venue.blocs.map((bloc) => (
        <div key={bloc.name ?? "rooms"} className={styles.bloc}>
          {bloc.name && <h5 className={styles.blocName}>{bloc.name}</h5>}
          <div className={layout === "rows" ? styles.roomRows : styles.roomCards}>
            {bloc.rooms.map(renderRoom)}
          </div>
        </div>
      ))}
    </section>
  );
}

/* ---------- Sessions explorer (Day 2) ---------- */

function SessionExplorer({
  slots,
  slotIndex,
  onSlotChange,
  view,
  onViewChange,
  anchorRef,
}: {
  slots: Slot[];
  slotIndex: number;
  onSlotChange: (index: number) => void;
  view: View;
  onViewChange: (view: View) => void;
  anchorRef: RefObject<HTMLElement | null>;
}) {
  const timeGroups = groupByVenue(slots[slotIndex]?.sessions ?? [], (s) => s.room);

  const roomGroups = groupByVenue(
    slots.flatMap((slot, i) => slot.sessions.map((session) => ({ session, slot: i }))),
    (entry) => entry.session.room,
  );
  return (
    <section ref={anchorRef} className={styles.explorer} aria-labelledby="sessions-heading">
      <header className={styles.explorerHeader}>
        {/* Mirrors the day header: title + muted line, one level smaller */}
        <div>
          <h3 id="sessions-heading" className={styles.explorerTitle}>
            Parallel sessions
          </h3>
          <p className={styles.explorerSub}>{SESSIONS_TITLE}</p>
        </div>

        <div className={styles.viewSwitch} role="group" aria-label="Show sessions">
          {(
            [
              ["time", "By time slot"],
              ["room", "By room"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => onViewChange(id)}
            >
              {view === id && (
                <motion.span
                  layoutId="viewPill"
                  className={styles.switchPill}
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span className={styles.switchLabel}>{label}</span>
            </button>
          ))}
        </div>
      </header>

      {view === "time" && (
        <div className={styles.slotTabs}>
          <div className={styles.slotTrack} role="group" aria-label="Time slot">
            {slots.map((slot, i) => (
              <button
                key={slot.time}
                type="button"
                className={styles.slotTab}
                aria-pressed={i === slotIndex}
                onClick={() => onSlotChange(i)}
              >
                {/* Desktop: full time. Phones: start time, so all four fit in one row */}
                <span className={styles.slotTime}>{slot.time}</span>
                <span className={styles.slotStart}>{slot.time.split("–")[0].trim()}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={view === "time" ? `time-${slotIndex}` : "room"}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE }}
        >
          {view === "time" ? (
            timeGroups.map((venue) => (
              <VenueSection
                key={venue.id}
                venue={venue}
                layout="rows"
                renderRoom={({ room, items }) => (
                  <div key={room} className={styles.roomRow}>
                    <div className={styles.roomName}>{room}</div>
                    <div className={styles.roomSessions}>
                      {items.map((session, i) => (
                        <SessionBody key={`${session.title}-${i}`} session={session} />
                      ))}
                    </div>
                  </div>
                )}
              />
            ))
          ) : (
            roomGroups.map((venue) => (
              <VenueSection
                key={venue.id}
                venue={venue}
                layout="cards"
                renderRoom={({ room, items }) => (
                  <div key={room} className={styles.roomCard}>
                    <h6 className={styles.roomCardName}>{room}</h6>
                    <ol className={styles.roomTimeline}>
                      {items.map(({ session, slot }, i) => (
                        <li key={`${slot}-${session.title}-${i}`} className={styles.roomEntry}>
                          {/* A talk's own time is more precise than its slot's */}
                          <span className={styles.roomEntryTime}>
                            {session.time ?? slots[slot].time}
                          </span>
                          <SessionBody session={session} showTime={false} />
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              />
            ))
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

/* ---------- Ceremony running order ---------- */

function AgendaDetails({ details }: { details: ProgramDetail[] }) {
  return (
    <ol
      className={`${styles.details} ${details.some((d) => d.time) ? "" : styles.detailsUntimed}`}
    >
      {details.map((d) => (
        <li key={d.title} className={styles.detail}>
          {d.time && <span className={styles.detailTime}>{d.time}</span>}
          <span className={styles.detailTitle}>{d.title}</span>
          {d.people && (
            <ul
              className={[
                styles.detailPeople,
                d.people.every((p) => !p.role) && styles.detailPeoplePlain,
                d.people.length > 6 && d.people.every((p) => !p.role) && styles.detailPeopleCols,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {d.people.map((p) => (
                <li key={p.name}>
                  <span className={styles.detailName}>{p.name}</span>
                  {p.role && <span className={styles.detailRole}>{p.role}</span>}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

/* ---------- Page ---------- */

export default function TechnicalProgramPage() {
  const [dayId, setDayId] = useState(PROGRAM_DAYS[0].id);
  const [slotIndex, setSlotIndex] = useState(0);
  const [view, setView] = useState<View>("time");
  const explorerRef = useRef<HTMLElement>(null);

  const day = PROGRAM_DAYS.find((d) => d.id === dayId) ?? PROGRAM_DAYS[0];
  const slots: Slot[] = day.items.flatMap((item) =>
    item.sessions ? [{ time: item.time, sessions: item.sessions }] : [],
  );

  const changeDay = (id: string) => {
    setDayId(id);
    setSlotIndex(0);
  };

  const openSlot = (index: number) => {
    setSlotIndex(index);
    setView("time");
    explorerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.ambientGlow} />
          <div className={styles.gridPattern} />

          <motion.div
            className={styles.heroContent}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE }}
          >
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLineLeft} />
              <span className={styles.eyebrowText}>TSYP XIV</span>
              <span className={styles.eyebrowLineRight} />
            </div>

            <h1 className={styles.title}>
              <span className={styles.solidText}>Technical </span>
              <span className={styles.outlinedText}>Program</span>
            </h1>

            <p className={styles.subtitle}>
              A three-day journey combining ceremonies, workshops, technical
              challenges, networking moments, and the Noosphere Forum.
            </p>

            <div className={styles.eventInfo}>
              <div className={styles.eventInfoItem}>
                <CalendarIcon />
                <span>14–16 December 2026</span>
              </div>
              <div className={styles.eventInfoItem}>
                <PinIcon />
                <span>Medina Congress Center, Yasmine Hammamet</span>
              </div>
            </div>
          </motion.div>
        </section>

        <section className={styles.programSection}>
          <div className={styles.programContainer}>
            <div className={styles.dayTabs} role="group" aria-label="Choose a day">
              {PROGRAM_DAYS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={styles.dayButton}
                  aria-pressed={d.id === day.id}
                  onClick={() => changeDay(d.id)}
                >
                  <span className={styles.dayLabel}>{d.label}</span>
                  <span className={styles.dayDate}>{d.shortDate}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={day.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: EASE }}
              >
                <header className={styles.dayHeader}>
                  <div>
                    <h2 className={styles.dayTitle}>{day.title}</h2>
                    <p className={styles.dayFullDate}>{day.dateLabel}</p>
                  </div>
                  <a
                    className={styles.downloadButton}
                    href="/docs/TSYP14-Program.pdf"
                    download="TSYP14-Program.pdf"
                  >
                    <DownloadIcon />
                    <span>Download PDF</span>
                  </a>
                </header>

                <ol className={styles.agenda}>
                  {day.items.map((item, i) => {
                    const [start, end] = item.time.split("–").map((t) => t.trim());
                    const index = item.sessions
                      ? slots.findIndex((s) => s.sessions === item.sessions)
                      : -1;
                    const variant =
                      index >= 0
                        ? styles.agendaSessions
                        : item.kind === "break"
                          ? styles.agendaBreak
                          : "";

                    return (
                      <motion.li
                        key={item.time}
                        className={`${styles.agendaItem} ${variant} ${
                          item.details ? styles.agendaItemTall : ""
                        }`}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, ease: EASE, delay: i * 0.035 }}
                      >
                        <span className={styles.agendaTime}>
                          <span className={styles.agendaStart}>{start}</span>
                          {end && (
                            <span className={styles.agendaEnd}>
                              <span className={styles.srOnly}>to </span>
                              {end}
                            </span>
                          )}
                        </span>

                        <span className={styles.agendaNode} aria-hidden="true" />

                        {index >= 0 ? (
                          <button
                            type="button"
                            className={styles.agendaCard}
                            onClick={() => openSlot(index)}
                          >
                            <span className={styles.agendaCardLine} aria-hidden="true" />
                            <span className={styles.agendaBody}>
                              <span className={styles.agendaTitle}>
                                {item.title}
                                <span className={styles.agendaSlot}>Time slot {index + 1}</span>
                              </span>
                              <span className={styles.agendaMeta}>
                                {plural(item.sessions!.length, "session")} across{" "}
                                {plural(
                                  groupByVenue(item.sessions!, (s) => s.room).length,
                                  "location",
                                )}
                              </span>
                            </span>
                            <span className={styles.agendaAction}>
                              <span className={styles.agendaActionText}>See sessions</span>
                              <span className={styles.agendaArrow}>
                                <ArrowIcon />
                              </span>
                            </span>
                          </button>
                        ) : item.kind === "break" ? (
                          <span className={styles.agendaPause}>
                            {isMeal(item.title) ? <MealIcon /> : <CupIcon />}
                            <span>{item.title}</span>
                            {durationLabel(item.time) && (
                              <span className={styles.agendaPauseLength}>
                                {durationLabel(item.time)}
                              </span>
                            )}
                          </span>
                        ) : (
                          <div className={`${styles.agendaCard} ${styles.agendaCardStatic}`}>
                            <span className={styles.agendaCardLine} aria-hidden="true" />
                            <span className={styles.agendaBody}>
                              <span className={styles.agendaTitle}>{item.title}</span>
                              {item.location && (
                                <span className={styles.agendaLocation}>
                                  <PinIcon />
                                  {item.location}
                                </span>
                              )}
                              {item.link && (
                                <Link href={item.link.href} className={styles.agendaLink}>
                                  {item.link.label}
                                  <span aria-hidden="true">→</span>
                                </Link>
                              )}
                            </span>
                            {item.details && <AgendaDetails details={item.details} />}
                          </div>
                        )}
                      </motion.li>
                    );
                  })}
                </ol>

                {slots.length > 0 && (
                  <SessionExplorer
                    slots={slots}
                    slotIndex={slotIndex}
                    onSlotChange={setSlotIndex}
                    view={view}
                    onViewChange={setView}
                    anchorRef={explorerRef}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
