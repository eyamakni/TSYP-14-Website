import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./sponsorPodium.module.css";
import type { Sponsor } from "./data";

/*
 * Sponsors on a podium: the first in the list stands in the middle, the
 * rest fan out to the sides, alternating left and right. Step height comes
 * from the sponsor's level. Logo and name are always visible.
 */

const LEVEL_CLASS: Record<Sponsor["level"], string> = {
  1: styles.level1,
  2: styles.level2,
  3: styles.level3,
};

/** Column (from the left) of each sponsor, given its rank in the list. */
function podiumPositions(count: number): number[] {
  const slots: number[] = [];
  for (let rank = 0; rank < count; rank++) {
    if (rank === 0) slots.push(rank);
    else if (rank % 2 === 1) slots.unshift(rank);
    else slots.push(rank);
  }
  const positions = new Array<number>(count);
  slots.forEach((rank, column) => (positions[rank] = column));
  return positions;
}

export default function SponsorPodium({ sponsors }: { sponsors: Sponsor[] }) {
  // Higher levels first; list order is kept within a level
  const ranked = [1, 2, 3].flatMap((level) => sponsors.filter((s) => s.level === level));
  const positions = podiumPositions(ranked.length);

  return (
    <ol className={styles.podium}>
      {ranked.map((sponsor, rank) => {
        const content = (
          <>
            <span
              className={styles.logo}
              style={{ "--logo-scale": sponsor.logoScale ?? 1 } as CSSProperties}
            >
              {sponsor.logo ? (
                <Image src={sponsor.logo} alt="" fill sizes="260px" unoptimized />
              ) : (
                <span className={styles.wordmark}>{sponsor.name}</span>
              )}
            </span>
            <span className={styles.step}>
              <span className={styles.name}>{sponsor.name}</span>
            </span>
          </>
        );

        return (
          <li
            key={sponsor.name}
            className={`${styles.place} ${LEVEL_CLASS[sponsor.level]}`}
            style={{ "--pos": positions[rank] } as CSSProperties}
          >
            {sponsor.website ? (
              <a
                href={sponsor.website}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.inner}
                aria-label={`${sponsor.name} (opens their website)`}
              >
                {content}
              </a>
            ) : (
              <div className={styles.inner}>{content}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
