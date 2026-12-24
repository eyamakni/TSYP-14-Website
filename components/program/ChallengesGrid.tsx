"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Challenge, CHALLENGES } from "@/app/program/challenges/challenges";
import { WINNERS, Podium } from "@/app/recap/winners";
import WinnersBack from "@/components/program/WinnersBack";

const EASE = [0.16, 1, 0.3, 1] as [
  number,
  number,
  number,
  number
];

/* ─────────────────────────────────────
   NAVIGATION ICON
───────────────────────────────────── */

function ArrowIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

/* ─────────────────────────────────────
   RECORD ICON
───────────────────────────────────── */

function PlayIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="6 3 20 12 6 21 6 3" />
    </svg>
  );
}

/* ─────────────────────────────────────
   CHEVRON ICON
───────────────────────────────────── */

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="9"
      height="9"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.2s ease",
      }}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/* ─────────────────────────────────────
   CALENDAR ICON
───────────────────────────────────── */

function CalendarIcon() {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="rgba(155,48,255,0.6)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

/* ─────────────────────────────────────
   SPECIFICATION DROPDOWN
───────────────────────────────────── */

/** Specification and recording links, shown on the back of every card. */
function ChallengeActions({ challenge }: { challenge: Challenge }) {
  return (
    <div
      style={{
        marginTop: "auto",
        display: "flex",
        gap: "8px",
        width: "100%",
      }}
    >
      {/* Specification */}

      <SpecificationButton
        challenge={challenge}
      />

      {/* Record */}

      {challenge.recordLink && (
        <button
          onClick={() =>
            window.open(
              challenge.recordLink,
              "_blank",
              "noopener,noreferrer"
            )
          }
          style={{
            flex: 1,
            minHeight: "var(--tap)",
          padding: "9px 8px",
            background:
              "rgba(255,255,255,0.035)",
            color:
              "rgba(255,255,255,0.85)",
            fontSize: "max(8.5px, var(--min-text))",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            borderRadius: "8px",
            border:
              "1px solid rgba(155,48,255,0.25)",
            cursor: "pointer",
            boxShadow:
              "0 0 10px rgba(155,48,255,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "5px",
            transition:
              "background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background =
              "rgba(155,48,255,0.12)";
            e.currentTarget.style.boxShadow =
              "0 0 20px rgba(155,48,255,0.2)";
            e.currentTarget.style.transform =
              "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background =
              "rgba(255,255,255,0.035)";
            e.currentTarget.style.boxShadow =
              "0 0 10px rgba(155,48,255,0.06)";
            e.currentTarget.style.transform =
              "translateY(0)";
          }}
        >
          <PlayIcon />
          Record
        </button>
      )}
    </div>
  );
}

function SpecificationButton({
  challenge,
}: {
  challenge: Challenge;
}) {
  const [open, setOpen] = useState(false);

  const hasMultipleSpecs = challenge.specLinks.length > 1;

  /* ─────────────────────────────
     SINGLE SPECIFICATION
  ───────────────────────────── */

  if (!hasMultipleSpecs) {
    return (
      <button
        onClick={() =>
          window.open(
            challenge.specLinks[0].url,
            "_blank",
            "noopener,noreferrer"
          )
        }
        style={{
          flex: challenge.recordLink ? 1 : undefined,
          width: challenge.recordLink ? undefined : "100%",
          minHeight: "var(--tap)",
          padding: "9px 8px",
          background:
            "linear-gradient(135deg, #9b30ff 0%, #7c3aed 100%)",
          color: "#ffffff",
          fontSize: "max(8.5px, var(--min-text))",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          borderRadius: "8px",
          border: "1px solid rgba(155,48,255,0.4)",
          cursor: "pointer",
          boxShadow: "0 0 12px rgba(155,48,255,0.2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "5px",
          transition:
            "box-shadow 0.2s ease, transform 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow =
            "0 0 24px rgba(155,48,255,0.4)";
          e.currentTarget.style.transform =
            "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow =
            "0 0 12px rgba(155,48,255,0.2)";
          e.currentTarget.style.transform =
            "translateY(0)";
        }}
      >
        <ArrowIcon />
        Specification
      </button>
    );
  }

  /* ─────────────────────────────
     MULTIPLE SPECIFICATIONS
  ───────────────────────────── */

  return (
    <div
      style={{
        position: "relative",
        flex: challenge.recordLink ? 1 : undefined,
        width: challenge.recordLink ? undefined : "100%",
      }}
    >
      <button
        onClick={() => setOpen((prev) => !prev)}
        style={{
          width: "100%",
          minHeight: "var(--tap)",
          padding: "9px 8px",
          background:
            "linear-gradient(135deg, #9b30ff 0%, #7c3aed 100%)",
          color: "#ffffff",
          fontSize: "max(8.5px, var(--min-text))",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          borderRadius: "8px",
          border: "1px solid rgba(155,48,255,0.4)",
          cursor: "pointer",
          boxShadow: open
            ? "0 0 24px rgba(155,48,255,0.4)"
            : "0 0 12px rgba(155,48,255,0.2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "5px",
          transition:
            "box-shadow 0.2s ease, transform 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow =
            "0 0 24px rgba(155,48,255,0.4)";
          e.currentTarget.style.transform =
            "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = open
            ? "0 0 24px rgba(155,48,255,0.4)"
            : "0 0 12px rgba(155,48,255,0.2)";
          e.currentTarget.style.transform =
            "translateY(0)";
        }}
      >
        <ArrowIcon />
        Specifications
        <ChevronIcon open={open} />
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            bottom: "calc(100% + 7px)",
            left: 0,
            width: "100%",
            background:
              "linear-gradient(145deg, rgba(30,10,60,0.99), rgba(10,4,25,0.99))",
            border:
              "1px solid rgba(155,48,255,0.25)",
            borderRadius: "8px",
            padding: "4px",
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.5), 0 0 20px rgba(155,48,255,0.08)",
            zIndex: 50,
          }}
        >
          {challenge.specLinks.map((spec, index) => (
            <button
              key={`${challenge.id}-spec-${index}`}
              onClick={() => {
                window.open(
                  spec.url,
                  "_blank",
                  "noopener,noreferrer"
                );
                setOpen(false);
              }}
              style={{
                width: "100%",
                padding: "8px 9px",
                background: "transparent",
                color: "rgba(255,255,255,0.82)",
                fontSize: "max(8px, var(--min-text))",
                fontWeight: 600,
                lineHeight: 1.3,
                textAlign: "left",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                transition:
                  "background 0.2s ease, color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background =
                  "rgba(155,48,255,0.12)";
                e.currentTarget.style.color =
                  "#ffffff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  "transparent";
                e.currentTarget.style.color =
                  "rgba(255,255,255,0.82)";
              }}
            >
              {spec.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────
   FLIP CARD
───────────────────────────────────── */

function ChallengeCard({
  challenge,
  index,
  inView,
  winners,
}: {
  challenge: Challenge;
  index: number;
  inView: boolean;
  winners?: Podium[];
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={
        inView
          ? { opacity: 1, y: 0 }
          : {}
      }
      transition={{
        duration: 0.6,
        ease: EASE,
        delay: 0.05 + index * 0.05,
      }}
      style={{
        position: "relative",
        minWidth: 0,
      }}
    >
      {/* Constant Purple Glow */}

      <div
        style={{
          position: "absolute",
          inset: "-12px",
          background:
            "radial-gradient(ellipse 80% 80% at 50% 100%, rgba(155,48,255,0.28) 0%, transparent 70%)",
          borderRadius: "24px",
          filter: "blur(16px)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      {/* Animated Border */}

      <div
        className="flip-card-border"
        style={{
          position: "relative",
          zIndex: 1,
          height: "var(--challenge-h)",
        }}
      >
        <div
          className={flipped ? "flip-card-wrapper flipped" : "flip-card-wrapper"}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("button, a")) return;
            if (window.matchMedia("(hover: none)").matches) setFlipped((f) => !f);
          }}
          style={{
            width: "100%",
            height: "100%",
          }}
        >
          <div className="flip-card-inner">

            {/* ─────────────────────────────
                FRONT
            ───────────────────────────── */}

            <div
              className="flip-card-front"
              style={{
                background:
                  "linear-gradient(145deg, rgba(18,10,35,0.95) 0%, rgba(8,4,18,0.98) 100%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "20px",
                padding: "24px 16px",
              }}
            >
              {/* Logos */}

              <div
                style={{
                  width: "100%",
                  minHeight: "100px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                  padding: "8px",
                }}
              >
                {challenge.logos.map(
                  (logo, logoIndex) => (
                    <div
                      key={`${challenge.id}-logo-${logoIndex}`}
                      style={{
                        width: "72px",
                        height: "72px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background:
                          "rgba(255,255,255,0.025)",
                        border:
                          "1px solid rgba(255,255,255,0.06)",
                        borderRadius: "14px",
                        padding: "8px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src={logo}
                        alt={`${challenge.name} logo ${
                          logoIndex + 1
                        }`}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          filter:
                            "brightness(0) invert(1) drop-shadow(0 0 8px rgba(255,255,255,0.15))",
                          transition:
                            "transform 0.3s ease",
                        }}
                      />
                    </div>
                  )
                )}
              </div>

              {/* Challenge Name */}

              <h3
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#ffffff",
                  textAlign: "center",
                  lineHeight: 1.3,
                  letterSpacing: "-0.01em",
                  margin: 0,
                  fontFamily:
                    "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
                }}
              >
                {challenge.name}
              </h3>
              <span className="flip-hint">Tap for the {winners ? "winners" : "details"}</span>
            </div>

            {/* ─────────────────────────────
                BACK
            ───────────────────────────── */}
            {winners ? <WinnersBack challenge={challenge} winners={winners} actions={<ChallengeActions challenge={challenge} />} /> : (

            <div
              className="flip-card-back"
              style={{
                background:
                  "linear-gradient(145deg, rgba(30,10,60,0.97) 0%, rgba(10,4,25,0.99) 100%)",
                display: "flex",
                flexDirection: "column",
                padding: "20px 16px",
                gap: "10px",
              }}
            >
              {/* Label + Title */}

              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    marginBottom: "6px",
                  }}
                >
                  <div
                    style={{
                      width: "4px",
                      height: "4px",
                      borderRadius: "50%",
                      background:
                        "rgba(155,48,255,0.9)",
                      boxShadow:
                        "0 0 5px rgba(155,48,255,0.6)",
                    }}
                  />

                  <span
                    style={{
                      fontSize: "max(7px, var(--min-text))",
                      fontWeight: 600,
                      letterSpacing: "0.35em",
                      textTransform: "uppercase",
                      color:
                        "rgba(155,48,255,0.6)",
                    }}
                  >
                    Challenge
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#ffffff",
                    lineHeight: 1.3,
                    margin: 0,
                    display: "-webkit-box",
                    WebkitLineClamp: 5,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    fontFamily:
                      "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {challenge.name}
                </h3>
              </div>

              {/* Dates */}

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
{/* Info Session */}
{challenge.infoSessionDate && (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "5px",
    }}
  >
    <CalendarIcon />

    <span
      style={{
        fontSize: "max(8.5px, var(--min-text))",
        color: "rgba(255,255,255,0.4)",
      }}
    >
      <span
        style={{
          color: "rgba(155,48,255,0.6)",
          fontWeight: 600,
        }}
      >
        Info Session:
      </span>{" "}
      {challenge.infoSessionDate}
    </span>
  </div>
)}

                {/* Phase 1 Deadline */}

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  <CalendarIcon />

                  <span
                    style={{
                      fontSize: "max(8.5px, var(--min-text))",
                      color:
                        "rgba(255,255,255,0.4)",
                    }}
                  >
                    <span
                      style={{
                        color:
                          "rgba(155,48,255,0.6)",
                        fontWeight: 600,
                      }}
                    >
                      Deadline:
                    </span>{" "}
                    {challenge.phase1Deadline}
                  </span>
                </div>
              </div>

              {/* Divider */}

              <div
                style={{
                  width: "100%",
                  height: "1px",
                  background:
                    "rgba(155,48,255,0.08)",
                }}
              />

              {/* Logos */}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                {challenge.logos.map(
                  (logo, logoIndex) => (
                    <div
                      key={`back-${challenge.id}-logo-${logoIndex}`}
                      style={{
                        width: "42px",
                        height: "42px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "5px",
                        borderRadius: "8px",
                        background:
                          "rgba(255,255,255,0.025)",
                        border:
                          "1px solid rgba(255,255,255,0.05)",
                      }}
                    >
                      <img
                        src={logo}
                        alt=""
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          filter:
                            "brightness(0) invert(1)",
                        }}
                      />
                    </div>
                  )
                )}
              </div>

              <ChallengeActions challenge={challenge} />
            </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────
   PAGE
───────────────────────────────────── */

export default function ChallengesGrid({ winnersMode = false }: { winnersMode?: boolean }) {
  const ref = useRef(null);

  const inView = useInView(ref, {
    once: true,
    margin: "-60px",
  });

  return (
    <main
      style={{
        background: "#000000",
        minHeight: "100vh",
      }}
    >
      {/* HERO */}

      <section
        style={{
          position: "relative",
          padding: "120px 24px 40px",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        {/* Background Glow */}

        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "700px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(155,48,255,0.06) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />

        {/* Label */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            ease: EASE,
          }}
        >
          {!winnersMode && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                width: "32px",
                height: "1px",
                background:
                  "linear-gradient(90deg, transparent, rgba(155,48,255,0.5))",
              }}
            />

            <span
              style={{
                fontSize: "max(10px, var(--min-text))",
                fontWeight: 700,
                letterSpacing: "0.38em",
                textTransform: "uppercase",
                color:
                  "rgba(155,48,255,0.6)",
              }}
            >
              TSYP 14 · Program
            </span>

            <span
              style={{
                width: "32px",
                height: "1px",
                background:
                  "linear-gradient(90deg, rgba(155,48,255,0.5), transparent)",
              }}
            />
          </div>
          )}
        </motion.div>

        {/* Title */}

        <motion.h1
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.1,
            duration: 0.7,
            ease: EASE,
          }}
          style={{
            fontSize: winnersMode
              ? "clamp(36px, 5vw, 60px)"
              : "clamp(36px, 6vw, 72px)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            margin: 0,
            fontFamily:
              "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
          }}
        >
          <span style={{ color: "#ffffff" }}>
            The{" "}
          </span>

          <span
            style={{
              background:
                "linear-gradient(135deg, #9b30ff 20%, #c084fc 80%)",
              WebkitBackgroundClip:
                "text",
              WebkitTextFillColor:
                "transparent",
            }}
          >
            Challenges
          </span>
        </motion.h1>
      </section>

      {/* Divider */}

      <div
        style={{
          width: "100%",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(155,48,255,0.2) 50%, transparent)",
        }}
      />


      {/* CARDS */}

      <section
        ref={ref}
        style={{
          padding: "60px 24px 120px",
        }}
      >
        <div
          className="challenges-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(4, 1fr)",
            gap: "20px",
            maxWidth: "1060px",
            margin: "0 auto",
          }}
        >
          {/* The SAC challenge has no results to show on the winners page. */}
          {(winnersMode ? CHALLENGES.filter((c) => c.id !== "challenge-0") : CHALLENGES).map(
            (challenge, index) => (
              <ChallengeCard
                key={challenge.id}
                challenge={challenge}
                index={index}
                inView={inView}
                winners={winnersMode ? WINNERS[challenge.id] ?? [] : undefined}
              />
            )
          )}
        </div>
      </section>

      {/* RESPONSIVE */}

      <style jsx>{`
        @media (max-width: 900px) {
          .challenges-grid {
            grid-template-columns: repeat(
              2,
              1fr
            ) !important;
          }
        }

        @media (max-width: 560px) {
          .challenges-grid {
            grid-template-columns: 1fr !important;
            max-width: 340px !important;
          }
        }
      `}</style>
    </main>
  );
}