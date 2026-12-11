import type { Metadata } from "next";
import type { ReactNode } from "react";
import Reveal from "./Reveal";
import styles from "./hackathon.module.css";

export const metadata: Metadata = {
  title: "Orange AI Hackathon | TSYP XIV",
  description:
    "The Orange AI Hackathon brings together talented students to innovate in the field of AI for Telecom.",
};

/* ---------- Icons ---------- */

type IconProps = { className?: string };

const svg = (path: ReactNode) =>
  function Icon({ className }: IconProps) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {path}
      </svg>
    );
  };

const RobotIcon = svg(
  <>
    <rect x="4" y="8" width="16" height="12" rx="3" />
    <path d="M12 4v4M9 13v1.5M15 13v1.5M2 13v3M22 13v3" />
    <circle cx="12" cy="3.5" r="1" />
  </>,
);
const NetworkIcon = svg(
  <>
    <rect x="9" y="2.5" width="6" height="5" rx="1" />
    <rect x="2.5" y="16.5" width="6" height="5" rx="1" />
    <rect x="15.5" y="16.5" width="6" height="5" rx="1" />
    <path d="M12 7.5V12M5.5 16.5V12h13v4.5" />
  </>,
);
const HeadsetIcon = svg(
  <>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="14" width="4" height="6" rx="1.5" />
    <rect x="17" y="14" width="4" height="6" rx="1.5" />
    <path d="M19 20a3 3 0 0 1-3 2.5h-2.5" />
  </>,
);
const CheckIcon = svg(<path d="M20 6 9 17l-5-5" />);

/* ---------- Content ---------- */

/** The three key facts, shown as big figures in the hero. */
const FACTS = [
  { figure: "13-14", label: "December 2026" },
  { figure: "22h", label: "Non-stop coding" },
  { figure: "3", label: "Winning teams" },
];

const FOCUS = [
  {
    icon: RobotIcon,
    title: "AI-Powered Solutions",
    text: "Leverage machine learning and AI to solve telecom challenges",
  },
  {
    icon: NetworkIcon,
    title: "Network Optimization",
    text: "Create intelligent systems for better connectivity",
  },
  {
    icon: HeadsetIcon,
    title: "Customer Experience Improvement",
    text: "Develop AI-powered solutions that anticipate customer needs and personalize their telecom experience.",
  },
];

const SKILLS = [
  "Strong coding skills (Python recommended)",
  "Data Operations familiarity",
  "AI/LLM experience",
  "Cloud Computing knowledge",
  "Basic Networking and Telecom knowledge (plus)",
];

type Stop = {
  /** Shown above the first stop of each day. */
  day?: { name: string; date: string };
  time: string;
  title: string;
  note?: string;
  /** The 22 hours of hacking run from this stop to the next one. */
  hacking?: boolean;
};

const TIMELINE: Stop[] = [
  {
    day: { name: "Day 1", date: "December 13" },
    time: "10:00 AM",
    title: "Check-in",
    note: "All teams must arrive before 11:00 AM",
  },
  { time: "12:00 PM", title: "Lunch and team setup" },
  { time: "1:00 PM", title: "Hackathon kick-off and theme announcement" },
  { time: "2:00 PM", title: "Start of 22-hour hacking period", hacking: true },
  { day: { name: "Day 2", date: "December 14" }, time: "12:00 PM", title: "Submission deadline" },
  {
    day: { name: "Awards", date: "December 15" },
    time: "Awards Ceremony",
    title: "Winners announcement & Prizes",
  },
];

/* Logos sit on the dark page: the TAC one is drawn in white, ODC has a version made for dark. */
const PARTNERS = [
  { src: "/tac.png", alt: "IEEE Tunisia Section Technical Activities Committee", mono: true },
  { src: "/partners/sponsors/orange-digital-center.png", alt: "Orange Digital Center", mono: false },
]

/* ---------- Page ---------- */

function Heading({ solid, outlined }: { solid: string; outlined: string }) {
  return (
    <h2 className={styles.heading}>
      <span className={styles.solid}>{solid} </span>
      <span className={styles.outlined}>{outlined}</span>
    </h2>
  );
}

export default function OrangeAiHackathonPage() {
  return (
    <main className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <Reveal>
            <p className={styles.eyebrow}>AI for Telecom Innovation</p>
            <h1 className={styles.title}>
              <span className={styles.solid}>Orange</span>
              <span className={styles.outlined}>AI Hackathon</span>
            </h1>
            <dl className={styles.facts}>
              {FACTS.map((f) => (
                <div key={f.label} className={styles.fact}>
                  <dt>{f.label}</dt>
                  <dd>{f.figure}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className={styles.heroVisual} delay={0.15}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hackathon/orange-ai-hackathon.png" alt="Orange AI Hackathon" width={460} height={460} />
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section className={styles.section}>
        <Reveal className={`${styles.container} ${styles.about}`}>
          <Heading solid="Hackathon" outlined="Challenge" />
          <div className={styles.aboutText}>
            <p className={styles.aboutLead}>
              The Orange AI Hackathon brings together talented students to innovate in the field of AI
              for Telecom.
            </p>
            <p className={styles.aboutBody}>
              This 22-hour intensive challenge pushes participants to develop cutting-edge solutions
              that address real-world telecommunication problems using artificial intelligence and
              machine learning.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Focus areas */}
      <section className={styles.section}>
        <div className={styles.container}>
          <Reveal>
            <Heading solid="Hackathon" outlined="Focus Areas" />
          </Reveal>
          <ul className={styles.focus}>
            {FOCUS.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal className={styles.focusRow} delay={i * 0.08}>
                  <span className={styles.focusIcon}>
                    <Icon className={styles.focusSvg} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Eligibility */}
      <section className={styles.section}>
        <div className={styles.container}>
          <Reveal>
            <Heading solid="Eligibility" outlined="Criteria" />
          </Reveal>
          <Reveal className={styles.panel}>
            <div className={styles.panelCol}>
              <h3 className={styles.panelTitle}>Who Can Participate?</h3>
              <ul className={styles.checks}>
                <li>
                  <CheckIcon className={styles.checkIcon} />
                  <span>
                    Students already <strong>registered for TSYP14</strong>
                  </span>
                </li>
                <li>
                  <CheckIcon className={styles.checkIcon} />
                  <span>
                    Up to <strong>3 additional students per Student Branch</strong> (not registered in
                    TSYP14)
                  </span>
                </li>
                <li>
                  <CheckIcon className={styles.checkIcon} />
                  <span>
                    Additional students must demonstrate <strong>strong technical skills in AI/ML</strong>
                  </span>
                </li>
                <li>
                  <CheckIcon className={styles.checkIcon} />
                  <span>
                    Selected additional students must complete <strong>TSYP registration</strong>{" "}
                    (special round provided)
                  </span>
                </li>
              </ul>
            </div>

            <div className={`${styles.panelCol} ${styles.team}`}>
              <div>
                <h3 className={styles.panelTitle}>Team Requirements</h3>
                <p className={styles.teamSize}>
                  <span>2-3</span> members per team
                </p>
              </div>
              <div className={styles.skillsBlock}>
                <p className={styles.skillsLabel}>Required Skills</p>
                <ul className={styles.skills}>
                  {SKILLS.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className={styles.section}>
        <div className={styles.container}>
          <Reveal>
            <Heading solid="Hackathon" outlined="Timeline" />
          </Reveal>
          <Reveal>
            <ol className={styles.timeline}>
              {TIMELINE.map((s) => (
                <li key={s.title} className={`${styles.stop} ${s.hacking ? styles.hacking : ""}`}>
                  <p className={styles.day} aria-hidden={!s.day}>
                    {s.day ? (
                      <>
                        <strong>{s.day.name}</strong> {s.day.date}
                      </>
                    ) : (
                      " "
                    )}
                  </p>
                  <span className={styles.node} />
                  <p className={styles.time}>{s.time}</p>
                  <p className={styles.stopTitle}>{s.title}</p>
                  {s.note && <p className={styles.note}>{s.note}</p>}
                  {s.hacking && <span className={styles.hackLabel}>22 hours of hacking</span>}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Partners */}
      <section className={`${styles.section} ${styles.sectionLast}`}>
        <Reveal className={`${styles.container} ${styles.partners}`}>
          <p className={styles.partnersLabel}>Powered by</p>
          <div className={styles.logos}>
            {PARTNERS.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.src} src={p.src} alt={p.alt} className={p.mono ? styles.logoMono : undefined} />
            ))}
          </div>
        </Reveal>
      </section>
    </main>
  );
}
