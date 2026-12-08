"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./technical.module.css";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

type SessionPart = {
  title: string;
  speaker?: string;
  time?: string;
};

type Session = {
  title: string;
  room: string;
  speaker?: string;
  tag?: string;
  /** Several talks grouped inside one box. The box shows `title` as its heading. */
  parts?: SessionPart[];
};

type ProgramItem = {
  time: string;
  title: string;
  sessions?: Session[];
};

type ProgramDay = {
  id: string;
  label: string;
  dateLabel: string;
  title: string;
  items: ProgramItem[];
};

/* ------------------------------------------------------------------ */
/*  Display order inside every slot:                                    */
/*  AOTN -> Workshops -> Forums -> Industrial Visits -> Challenges      */
/*  (any other tag – Talk, Panel, Mentorship… – counts as a workshop)   */
/* ------------------------------------------------------------------ */

const GROUP_ORDER: Record<string, number> = {
  AOTN: 0,
  Workshop: 1,
  Forum: 2,
  "Industrial Visit": 3,
  Challenge: 4,
};

const groupRank = (s: Session) => GROUP_ORDER[s.tag ?? ""] ?? 1;

// Array.prototype.sort is stable, so the order inside each group is kept.
const sortSessions = (list: Session[]): Session[] =>
  [...list].sort((a, b) => groupRank(a) - groupRank(b));

/* ------------------------------------------------------------------ */
/*  Day 2 – parallel sessions (source: room/session planning PDF)       */
/*  Only CONFIRMED (green) sessions have details, the rest are "TBD".   */
/*  Edit titles / speakers / rooms here only.                           */
/* ------------------------------------------------------------------ */

const SLOT_1: Session[] = sortSessions([
  // AOTN
  { title: "Architects of the Noosphere Forum (1/4)", room: "Hannibal Congress Room", tag: "AOTN" },

  // Workshops & talks
  {
    title: "Next-Gen Cybersecurity: Skills, Careers & Opportunities in the AI Era",
    room: "Cesar 4",
    speaker: "Wajih Ltaief",
    tag: "Workshop",
  },
  {
    title: "Energy & Sustainability – ENERWISE: Energy Optimization & Carbon Accounting (1/2)",
    room: "Cesar 7",
    speaker: "Pr. Khaled Mhamdi",
    tag: "Workshop",
  },
  {
    title: "Ace your Job Interview",
    room: "Cesar Amphitheater",
    speaker: "Faten Ayari & Ahlem Amdouni",
    tag: "Workshop",
  },
  { title: "CS Symposium (1/2)", room: "Nuptune", tag: "Workshop" },
  {
    title: "Labo Médis : Processus Innovateur (1/2)",
    room: "Jupiter",
    speaker: "Dr. Salim Ouertani",
    tag: "Workshop",
  },
  {
    title: "SPS Session",
    room: "Palmier",
    speaker: "Mrs. Maha Charfeddine & Hamza Boudour Haj Ammar",
    tag: "Workshop",
  },
  {
    title: "How Climate Decisions Are Made: From Global Negotiations to National Targets",
    room: "Figuier",
    speaker: "Mrs. Hela Bouallegue",
    tag: "Workshop",
  },
  {
    title: "Designing High-Performance Retrieval Pipelines",
    room: "Laurier",
    speaker: "Hafedh Hichri",
    tag: "Workshop",
  },
  {
    title: "Inside the Chip: A Beginner's Guide to Digital Hardware Design",
    room: "Jasmin",
    speaker: "Raef Ben Jeddou",
    tag: "Workshop",
  },
  {
    title: "AWS Community Day (1/4)",
    room: "El Mehari – Sidi Bou Said Room",
    tag: "Workshop",
    parts: [
      {
        title: "Opening Keynote: AWS Community",
        speaker: "Ilias Papachristos",
        time: "9:00 – 9:30 AM",
      },
      {
        title: "From Data to Intelligence: Building the Future with Machine Learning on AWS",
        speaker: "Khouloud Ghabi",
        time: "9:30 – 10:30 AM",
      },
    ],
  },
  {
    title: "Are LLMs the Future of Modelling Human Decisions?",
    room: "El Mehari – Kairouane Room",
    speaker: "Rim Taallah",
    tag: "Workshop",
  },
  {
    title: "Building LLM Applications with Prompt Engineering (1/3)",
    room: "El Mehari – Sfax Room",
    speaker: "Amal Jlassi",
    tag: "Workshop",
  },

  // Forums
  { title: "IES Forum (1/2)", room: "Oliver", tag: "Forum" },

  // Industrial visits
  { title: "Industrial Visit", room: "Figaec Aero, WeWire Hammamet", tag: "Industrial Visit" },

  // Challenges
  { title: "Challenge: AESS - RAS", room: "Cesar 1", tag: "Challenge" },
  { title: "Challenge: CAS and RFID", room: "Cesar 2", tag: "Challenge" },
  { title: "Challenge: PES & IES", room: "Cesar 3", tag: "Challenge" },
]);

const SLOT_2: Session[] = sortSessions([
  // AOTN
  { title: "Architects of the Noosphere Forum (2/4)", room: "Hannibal Congress Room", tag: "AOTN" },

  // Workshops & talks
  {
    title: "Building a Grid that can Take the Heat (IEEE YP Climate & Sustainability Subcommittee)",
    room: "Cesar 4",
    speaker: "Mrs. Zainab Abdelrazzak",
    tag: "Workshop",
  },
  {
    title: "Toward Physical AI: Humanoid Robotics",
    room: "Cesar 6",
    speaker: "Mahdi Zayet & Mohamed Aziz Chouaibi",
    tag: "Workshop",
  },
  {
    title: "Energy & Sustainability – ENERWISE: Energy Optimization & Carbon Accounting (2/2)",
    room: "Cesar 7",
    speaker: "Pr. Khaled Mhamdi",
    tag: "Workshop",
  },
  { title: "Inside IEEE Tunisia TAC", room: "Cesar Amphitheatre", speaker: "TAC Tunisia", tag: "Talk" },
  { title: "CS Symposium (2/2)", room: "Nuptune", tag: "Workshop" },
  {
    title: "Labo Médis : Profiling (2/2)",
    room: "Jupiter",
    speaker: "Dr. Salim Ouertani",
    tag: "Workshop",
  },
  {
    title: "Learning From Failure: What Startups Teach Us Before We Build",
    room: "Figuier",
    speaker: "Mrs. Hela Bouallegue & Raef Ben Jeddou",
    tag: "Workshop",
  },
  {
    title: "Interpersonal Communication",
    room: "Laurier",
    speaker: "Abdelaziz Mediouni",
    tag: "Workshop",
  },
  {
    title: "AWS Community Day (2/4)",
    room: "El Mehari – Sidi Bou Said Room",
    tag: "Workshop",
    parts: [
      {
        title: "Create Your Own Role-Playing Game with Agentic AI Using Strands Agents",
        speaker: "Arnaud Jean",
        time: "11:00 AM – 12:00 PM",
      },
      {
        title: "Konoha Academy: Where the World of Naruto Meets AWS",
        speaker: "Ferdaws Ksiksi",
        time: "12:00 – 12:30 PM",
      },
    ],
  },
  {
    title: "From Laptop LangGraph to Production on AWS (Bedrock AgentCore + Serverless)",
    room: "El Mehari – Kairouane Room",
    speaker: "Rakia Ben Sassi",
    tag: "Workshop",
  },
  {
    title: "Building LLM Applications with Prompt Engineering (2/3)",
    room: "El Mehari – Sfax Room",
    speaker: "Amal Jlassi",
    tag: "Workshop",
  },

  // Forums
  { title: "IES Forum (2/2)", room: "Oliver", tag: "Forum" },

  // Industrial visits
  { title: "Industrial Visit", room: "Figaec Aero, WeWire Hammamet", tag: "Industrial Visit" },

  // Challenges
  { title: "Challenge: WIE & TEMS & Entrepreneurship", room: "Cesar 2", tag: "Challenge" },
  {
    title:
      "Challenge: IEEE SIGHT Tunisia Section Group / CEDA Tunisia Section / Systems Council Tunisia Section",
    room: "Cesar 3",
    tag: "Challenge",
  },
  { title: "Challenge: YP AG, CS Chapter, CN AG, AI, Cyber", room: "Cesar 8", tag: "Challenge" },
]);

const SLOT_3: Session[] = sortSessions([
  // AOTN
  { title: "Architects of the Noosphere Forum (3/4)", room: "Hannibal Congress Room", tag: "AOTN" },

  // Workshops & talks
  {
    title: "From Concept to Connected Embedded Platform: Hardware & Wireless Connectivity",
    room: "Cesar 4",
    speaker: "Mr. Amine Guesmi",
    tag: "Workshop",
  },
  {
    title: "From Model to Production: Building Scalable and Reliable AI Systems with MLOps",
    room: "Cesar 6",
    speaker: "Mrs. Imen Selmi",
    tag: "Workshop",
  },
  {
    title: "Building an Autonomous Mobile Robot (1/2)",
    room: "Cesar 7",
    speaker: "Mr. Montassar Hamza",
    tag: "Workshop",
  },
  {
    title: "Engineering careers in the age of AI",
    room: "Cesar Amphitheater",
    speaker: "TAC Tunisia",
    tag: "Talk",
  },
  {
    title: "SIGHT SPARK: Igniting Ideas, Connecting Innovators, Empowering Humanity",
    room: "Nuptune",
    speaker: "Amira Ouerfelli",
    tag: "Talk",
  },
  {
    title: "From Seeing to Reasoning: The Evolution of Vision AI toward Agentic Intelligence",
    room: "Palmier",
    speaker: "Mr. Yousri Kessentini",
    tag: "Workshop",
  },
  {
    title: "From ideas to impact in the Noosphere ",
    room: "Figuier",
    speaker: "Tasnim Chiboub",
    tag: "Workshop",
  },
  {
    title: "IT Consulting: Agility in the Age of AI",
    room: "Laurier",
    speaker: "Ghalia Ben Jemia",
    tag: "Workshop",
  },
  { title: "Region 8 SAC", room: "Jasmin", speaker: "Mr. Ala Chalghaf", tag: "Talk" },
  {
    title: "AWS Community Day (3/4)",
    room: "El Mehari – Sidi Bou Said Room",
    tag: "Workshop",
    parts: [
      {
        title: "Business Intelligence on AWS: From Data to Decisions",
        speaker: "Houria El Ghoul",
        time: "2:30 – 3:30 PM",
      },
      {
        title: "From AI to Generative AI and AI Agents: Building the Next Generation of Intelligent Systems",
        speaker: "Sameh Horri",
        time: "3:30 – 4:00 PM",
      },
    ],
  },
  {
    title: "AI Coding Best Practices",
    room: "El Mehari – Kairouane Room",
    speaker: "Abderrahmen Brinis",
    tag: "Workshop",
  },
  {
    title: "Building LLM Applications with Prompt Engineering (3/3)",
    room: "El Mehari – Sfax Room",
    speaker: "Amal Jlassi",
    tag: "Workshop",
  },

  // Forums
  {
    title: "Counselor and Students Leader Forum (IEEE SAC TN)",
    room: "Oliver",
    speaker: "Mr. Ahmed Aouididi",
    tag: "Forum",
  },

  // Challenges
  { title: "IAS Challenge", room: "Cesar 2", tag: "Challenge" },
  { title: "Cabinguard ADI Challenge", room: "Cesar 3", tag: "Challenge" },
  { title: "Challenge: GRSS – Ground Truth Under Attack", room: "Cesar 8", tag: "Challenge" },
]);

const SLOT_4: Session[] = sortSessions([
  // AOTN
  { title: "Architects of the Noosphere Forum (4/4)", room: "Hannibal Congress Room", tag: "AOTN" },

  // Workshops, talks & others
  {
    title: "IEEE IAS Leadership & Career Roundtable",
    room: "Cesar 1",
    speaker: "IAS Tunisia",
    tag: "Roundtable",
  },
  { title: "AESS Mentorship (2 hours)", room: "Cesar 4", speaker: "AESS Tunisia", tag: "Mentorship" },
  {
    title: "Design Thinking ",
    room: "Cesar 6",
    speaker: "Ibtissem Mallouche",
    tag: "Workshop",
  },
  {
    title: "Hack the Future: Intelligent, Programmable and Secure Networks from 5G to 6G",
    room: "Cesar Amphitheater",
    speaker: "Habib Cherif & Rayen Dammak",
    tag: "Talk",
  },
  {
    title: "Engineer to Leader (E2L)",
    room: "Nuptune",
    speaker: "Iraqi Ali",
    tag: "Workshop",
  },
  {
    title: "Talk (MTTS Session)",
    room: "Figuier",
    speaker: "Mr. Zied Bouida",
    tag: "Talk",
  },
  {
    title: "Talk (MTTS Session)",
    room: "Figuier",
    speaker: "Mr. Zied Bouida",
    tag: "Talk",
  },
    {
    title: "From Prompt  to Prefab: Game Dev with Unity and AI",
    room: "Laurier",
    speaker: "Marouen Khadhar",
    tag: "Workshop",
  },
  {
    title: "AI in SRE: Engineering the Future of Reliable Operations",
    room: "Jasmin",
    speaker: "Mohamed Salah Naija",
    tag: "Workshop",
  },
    {
    title: "WIE Panel: Beyond Technical Excellence: Building Leadership, Confidence, and Impact",
    room: "Oliver",
    speaker: "Winnie YE & Rim Cherif & Ryma Abassi",
    tag: "Panel",
  },
  {
    title: "AWS Community Day (4/4)",
    room: "El Mehari – Sidi Bou Said Room",
    tag: "Workshop",
    parts: [
      {
        title: "AWS Fundamentals",
        speaker: "Mahdi Ben Fredj",
        time: "4:30 – 6:00 PM",
      },
    ],
  },
  {
    title: "From Prompt to Product: Build Your SaaS with Vibe Coding and AI",
    room: "El Mehari – Kairouane Room",
    speaker: "Mohamed Dridi",
    tag: "Workshop",
  },
  { title: "YP Meetup", room: "Open Space", tag: "Meetup" },

  // Forums / panels

]);

const SESSIONS_TITLE = "Workshops, Technical Challenge Pitching & Noosphere Forum";

const PROGRAM_DAYS: ProgramDay[] = [
  {
    id: "day-1",
    label: "Day 1",
    dateLabel: "14 December 2026",
    title: "Arrival, Opening & Networking",
    items: [
      { time: "8:00 AM - 12:00 PM", title: "Check-in & Booth Setup" },
      { time: "1:30 PM - 5:00 PM", title: "Opening Ceremony" },
      { time: "5:00 PM - 5:30 PM", title: "Networking Break" },
      { time: "5:30 PM - 7:30 PM", title: "Job Fair" },
      { time: "7:30 PM - 9:30 PM", title: "Dinner" },
      {
        time: "9:30 PM - 12:00 AM",
        title: "Networking Night & Surprise Challenge",
      },
    ],
  },
  {
    id: "day-2",
    label: "Day 2",
    dateLabel: "15 December 2026",
    title: "Workshops, Challenges & Awards",
    items: [
      { time: "7:00 AM - 8:30 AM", title: "Breakfast" },
      {
        time: "9:00 AM - 10:30 AM",
        title: SESSIONS_TITLE,
        sessions: SLOT_1,
      },
      { time: "10:30 AM - 11:00 AM", title: "Networking Break" },
      {
        time: "11:00 AM - 12:30 PM",
        title: SESSIONS_TITLE,
        sessions: SLOT_2,
      },
      { time: "12:30 PM - 2:00 PM", title: "Networking Break" },
      {
        time: "2:30 PM - 4:00 PM",
        title: SESSIONS_TITLE,
        sessions: SLOT_3,
      },
      { time: "4:00 PM - 4:30 PM", title: "Networking Break" },
      {
        time: "4:30 PM - 6:00 PM",
        title: SESSIONS_TITLE,
        sessions: SLOT_4,
      },
      { time: "6:00 PM - 7:00 PM", title: "Transition Break" },
      { time: "7:00 PM - 8:30 PM", title: "Dinner" },
      { time: "9:00 PM - 12:00 AM", title: "Awards Ceremony" },
    ],
  },
  {
    id: "day-3",
    label: "Day 3",
    dateLabel: "16 December 2026",
    title: "Finals, Voting & Closing",
    items: [
      { time: "7:00 AM - 9:00 AM", title: "Breakfast & Check-out" },
      { time: "9:30 AM - 10:30 AM", title: "Tunisia Section Awards" },
      {
        time: "10:30 AM - 12:30 PM",
        title: "Three Finalists Pitching, Q&A & Voting",
      },
      { time: "12:30 PM - 12:50 PM", title: "Winner Announcement" },
      { time: "12:50 PM - 1:00 PM", title: "Closing Word" },
    ],
  },
];

function CalendarIcon() {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="4"
        width="18"
        height="18"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 6v6l4 2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      className={styles.pinIcon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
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

function SessionCard({ session }: { session: Session }) {
  const hasParts = !!session.parts?.length;

  return (
    <div className={styles.sessionCard}>
      {session.tag && <span className={styles.sessionTag}>{session.tag}</span>}

      <h4 className={styles.sessionTitle}>{session.title}</h4>

      <div className={styles.sessionRoom}>
        <PinIcon />
        <span>{session.room}</span>
      </div>

      {hasParts ? (
        <div className={styles.sessionParts}>
          {session.parts!.map((part, i) => (
            <div key={`${part.title}-${i}`} className={styles.sessionPart}>
              {part.time && (
                <span className={styles.sessionPartTime}>{part.time}</span>
              )}
              <h5 className={styles.sessionPartTitle}>{part.title}</h5>
              {part.speaker && (
                <div className={styles.sessionPartSpeaker}>{part.speaker}</div>
              )}
            </div>
          ))}
        </div>
      ) : (
        session.speaker && (
          <div className={styles.sessionSpeaker}>{session.speaker}</div>
        )
      )}
    </div>
  );
}

function ProgramCard({
  item,
  index,
}: {
  item: ProgramItem;
  index: number;
}) {
  const hasSessions = !!item.sessions?.length;

  return (
    <motion.article
      className={`${styles.programCard} ${
        hasSessions ? styles.programCardWide : ""
      }`}
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.55,
        ease: EASE,
        delay: index * 0.045,
      }}
    >
      <div className={styles.cardTime}>
        <ClockIcon />
        <span>{item.time}</span>
      </div>

      <h3 className={styles.cardTitle}>{item.title}</h3>

      {hasSessions && (
        <>
          <p className={styles.sessionCount}>
            {item.sessions!.length} parallel sessions
          </p>
          <div className={styles.sessionGrid}>
            {item.sessions!.map((session, i) => (
              <SessionCard
                key={`${session.room}-${session.title}-${i}`}
                session={session}
              />
            ))}
          </div>
        </>
      )}
    </motion.article>
  );
}

export default function TechnicalProgramPage() {
  const [activeDayId, setActiveDayId] = useState(PROGRAM_DAYS[0].id);

  const activeDay =
    PROGRAM_DAYS.find((day) => day.id === activeDayId) ?? PROGRAM_DAYS[0];

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.ambientGlowOne} />
        <div className={styles.ambientGlowTwo} />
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
              <span>14-16 December 2026</span>
            </div>

            <div className={styles.eventInfoItem}>
              <span className={styles.infoDot} />
              <span>Medina Congress Center, Yasmine Hammamet, Tunisia</span>
            </div>
          </div>
        </motion.div>
      </section>

      <section className={styles.programSection}>
        <div className={styles.programContainer}>
          <motion.div
            className={styles.programNotice}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <strong>Program is subject to change.</strong> The final version of
            the program will be available on <strong>30 November 2026</strong>.
          </motion.div>

          <motion.div
            className={styles.dayTabs}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE, delay: 0.2 }}
          >
            {PROGRAM_DAYS.map((day) => (
              <button
                key={day.id}
                type="button"
                className={`${styles.dayButton} ${
                  activeDayId === day.id ? styles.dayButtonActive : ""
                }`}
                onClick={() => setActiveDayId(day.id)}
              >
                <span className={styles.dayLabel}>{day.label}</span>
                <span className={styles.dayDate}>{day.dateLabel}</span>
              </button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay.id}
              className={styles.scheduleLayout}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <aside className={styles.daySummary}>
                <div className={styles.summaryTopLine} />

                <span className={styles.summaryLabel}>{activeDay.label}</span>

                <h2 className={styles.summaryTitle}>{activeDay.title}</h2>

                <p className={styles.summaryDate}>{activeDay.dateLabel}</p>
              </aside>

              <div className={styles.timeline}>
                <div className={styles.timelineLine} />

                {activeDay.items.map((item, index) => (
                  <ProgramCard
                    key={`${item.time}-${item.title}`}
                    item={item}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}