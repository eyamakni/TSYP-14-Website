import Image from "next/image";
import type { Metadata } from "next";
import RecapTitle from "@/components/recap/RecapTitle";
import styles from "./noosphere.module.css";

export const metadata: Metadata = { title: "The Noosphere | TSYP 14" };

const KEY_IDEAS = [
  {
    title: "Collective Intelligence",
    text: "The noosphere represents a shared sphere of human thought, knowledge, reasoning, and collaboration.",
  },
  {
    title: "Connected Systems",
    text: "Teams are encouraged to build systems that connect people, information, institutions, and technologies instead of creating isolated solutions.",
  },
  {
    title: "Ethical Decision-Making",
    text: "Solutions should help communities make responsible decisions, especially when time, trust, and resources are limited.",
  },
  {
    title: "Resilience Under Pressure",
    text: "The objective is to strengthen how communities prepare, respond, adapt, and recover during difficult situations.",
  },
];

export default function NoospherePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <RecapTitle lead="The" accent="Noosphere" align="left" style={{ fontSize: "clamp(44px, 6.4vw, 84px)" }} />
          <p className={styles.lead}>
            Designing ethical, collaborative intelligence systems that help
            communities reason, decide, and act wisely under pressure.
          </p>
        </div>
        <Image
          src="/noosphere.webp"
          alt="Earth wrapped in a glowing mesh of connected points, the TSYP 14 theme illustration"
          width={1200}
          height={1167}
          unoptimized
          priority
          className={styles.globe}
        />
      </section>

      <div className={styles.body}>
        <section className={styles.passage}>
          <h2>What is the Noosphere?</h2>
          <div>
            <p>
              The noosphere is the idea of a third layer of the planet,
              alongside the geosphere and biosphere: the sphere of collective
              human thought and reasoning.
            </p>
            <p>
              “Architects of the Noosphere” borrows that image on purpose.
              Teams are not asked to build an isolated piece of software or
              hardware, but to design a connected layer of ethical,
              collective intelligence.
            </p>
          </div>
        </section>

        <section className={styles.passage}>
          <h2>Why does it matter?</h2>
          <div>
            <p>
              Recent crises show that technology alone rarely saves a system
              under stress.
            </p>
            <p>
              What breaks first is often not the infrastructure, but the
              decision-making around it: fragmented information, eroded trust,
              weak coordination, and ethical shortcuts taken in a hurry.
            </p>
          </div>
        </section>

        <section className={styles.vision}>
          <h2>Designing intelligence that communities can trust.</h2>
          <p>
            Student teams design ethical, collaborative intelligence systems
            across technological, organizational, and social contexts to
            strengthen how communities decide and recover under pressure.
          </p>
        </section>

        <dl className={styles.ideas}>
          {KEY_IDEAS.map((idea) => (
            <div key={idea.title}>
              <dt>{idea.title}</dt>
              <dd>{idea.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </main>
  );
}
