"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./whoWeAre.module.css";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

/* All nine are shown at once in a compact grid (no carousel). */
const ORGANIZATIONS = [
  {
    id: "ieee-insat",
    logo: "/sb.png",
    title: "IEEE INSAT SB",
    label: "Student Branch",
    fact: "Organizer of TSYP XIV",
    website: "https://insat.ieee.tn/",
  },
  {
    id: "sac-tunisia",
    logo: "/sac.png",
    title: "SAC Tunisia",
    label: "Student Activities",
    fact: "The students' voice in IEEE Tunisia",
    website: "https://ieee.tn/activities/sac/",
  },
  {
    id: "tac-tunisia",
    logo: "/tac.png",
    title: "TAC Tunisia",
    label: "Technical Activities",
    fact: "30 technical chapters",
    website: "https://ieee.tn/activities/tac/",
  },
  {
    id: "yp-tunisia",
    logo: "/yp-tunisia.png",
    title: "YP Tunisia",
    label: "Young Professionals",
    fact: "Founded in 2010",
    website: "https://yp.ieee.tn/",
  },
  {
    id: "ieee-tunisia-section",
    logo: "/ieee-tunisia-light.png",
    title: "IEEE Tunisia Section",
    label: "National Section",
    fact: "55+ student branches",
    website: "https://ieee.tn/",
  },
  {
    id: "ieee-region-8",
    logo: "/ieee-region8.png",
    title: "IEEE Region 8",
    label: "EMEA Region",
    fact: "80+ sections across EMEA",
    website: "https://ieeer8.org/",
  },
  {
    id: "ieee-global",
    logo: "/ieee-global.webp",
    title: "IEEE Global",
    label: "Global Network",
    fact: "Advancing technology for humanity",
    website: "https://www.ieee.org/",
  },
  {
    id: "insat-university",
    logo: "/insat.png",
    title: "INSAT University",
    label: "Academic Institution",
    fact: "Tunis, Tunisia",
    website: "https://insat.rnu.tn/",
  },
  {
    id: "university-of-carthage",
    logo: "/ucar.png",
    title: "University of Carthage",
    label: "Public University",
    fact: "289 degree programs",
    website: "https://ucar.rnu.tn/",
  },
];

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.externalIcon} aria-hidden="true">
      <path
        d="M7 17 17 7M10 7h7v7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function OrganizationCard({
  organization,
  index,
  inView,
}: {
  organization: (typeof ORGANIZATIONS)[number];
  index: number;
  inView: boolean;
}) {
  return (
    <motion.a
      href={organization.website}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: EASE, delay: 0.15 + index * 0.05 }}
    >
      <span className={styles.logoArea}>
        <Image src={organization.logo} alt="" fill sizes="96px" className={styles.logo} unoptimized />
      </span>

      <span className={styles.cardBody}>
        <span className={styles.cardLabel}>{organization.label}</span>
        <h3 className={styles.cardTitle}>{organization.title}</h3>
        <span className={styles.cardFact}>{organization.fact}</span>
      </span>

      <ExternalIcon />
    </motion.a>
  );
}

export default function WhoWeAreSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="who-we-are" ref={sectionRef} className={styles.section}>
      <div className={styles.ambientGlow} />
      <div className={styles.gridPattern} />

      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            <span className={styles.eyebrowText}>Who We Are</span>
            <span className={styles.eyebrowLine} />
          </div>

          <h2 className={styles.title}>
            <span className={styles.solidText}>The Organizations </span>
            <span className={styles.outlinedText}>Behind TSYP 14</span>
          </h2>

          <p className={styles.subtitle}>
            TSYP 14 is shaped by a strong ecosystem of IEEE communities,
            academic institutions, technical committees, and student-driven
            organizations.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {ORGANIZATIONS.map((organization, index) => (
            <OrganizationCard
              key={organization.id}
              organization={organization}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
