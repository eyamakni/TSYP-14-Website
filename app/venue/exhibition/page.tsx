import type { Metadata } from "next";
import styles from "./exhibition.module.css";
import ExhibitionMap from "./ExhibitionMap";

export const metadata: Metadata = {
  title: "Exhibition Floor Plan | TSYP XIV",
  description:
    "Find every booth at the TSYP XIV exhibition: sponsors, IEEE societies, student branches and startups, Exhibition Center, Medina Congress Center.",
};

export default function ExhibitionPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.ambientGlow} />
        <div className={styles.gridPattern} />

        <div className={styles.heroContent}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLineLeft} />
            <span className={styles.eyebrowText}>14–16 December 2026</span>
            <span className={styles.eyebrowLineRight} />
          </div>

          <h1 className={styles.title}>
            <span className={styles.solidText}>Exhibition </span>
            <span className={styles.outlinedText}>Floor Plan</span>
          </h1>

          <p className={styles.subtitle}>
            Every booth in the Exhibition Center, Expo 1 and Expo 2. Search for your
            student branch, a sponsor or an IEEE society to see where it stands.
          </p>
          <p className={styles.subtitle} style={{ marginTop: 4, fontSize: 14 }}>
            <a href="/recap/repartition/" style={{ display: "inline-block", padding: "10px 0", color: "#d2beff", textDecoration: "underline", textUnderlineOffset: 3 }}>
              How student branches got their hotels and booths →
            </a>
          </p>
        </div>
      </section>

      <section className={styles.content}>
        <ExhibitionMap />
      </section>
    </main>
  );
}
