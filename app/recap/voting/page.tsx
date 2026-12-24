import type { Metadata } from "next";
import { Cinzel } from "next/font/google";
import RecapTitle from "@/components/recap/RecapTitle";
import { CANDIDATES } from "./results";
import s from "./voting.module.css";

export const metadata: Metadata = { title: "Voting Results | TSYP 14" };

/** The typeface ESPRIT set "Bonds Beyond Time" in. */
const cinzel = Cinzel({ subsets: ["latin"], weight: "800" });

const PLACES = ["Elected host", "Second", "Third"];

export default function VotingPage() {
  const total = CANDIDATES.reduce((n, c) => n + c.votes, 0);
  return (
    <main className={s.page}>
      <RecapTitle lead="Voting" accent="Results" />
      <p className={s.intro}>
        Three student branches ran to host TSYP 15, each with its own theme.
        {" "}{total} votes were cast; every dot below is one of them.
      </p>

      <ol className={s.list}>
        {CANDIDATES.map((c, i) => (
          <li key={c.sb} className={i === 0 ? `${s.row} ${s.winner}` : s.row}>
            <div className={s.who}>
              <p className={s.place}>{PLACES[i]}</p>
              {c.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={s.logo} {...c.logo} alt={c.sb} />
              ) : (
                <p className={s.name}>{c.sb}</p>
              )}
            </div>
            <div className={s.theme}>
              {c.themeArt ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className={c.themeArt.width > c.themeArt.height * 2 ? s.wide : s.square}
                  {...c.themeArt}
                  alt={`Proposed theme: ${c.theme}`}
                />
              ) : (
                <p className={`${s.wordmark} ${cinzel.className}`}>{c.theme}</p>
              )}
            </div>
            <div className={s.dots} aria-hidden="true">
              {Array.from({ length: c.votes }, (_, d) => (
                <i key={d} style={{ animationDelay: `${i * 120 + d * 35}ms` }} />
              ))}
            </div>
            <p className={s.votes}>
              <b>{c.votes}</b> votes
            </p>
          </li>
        ))}
      </ol>
    </main>
  );
}
