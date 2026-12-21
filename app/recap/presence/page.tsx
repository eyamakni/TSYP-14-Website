import type { Metadata } from "next";
import data from "../recap-data.json";
import s from "../recap.module.css";
import RecapTitle from "@/components/recap/RecapTitle";

export const metadata: Metadata = { title: "Attendance | TSYP 14 Recap" };

type Cell = number[] | null;

function PctCell({ c }: { c: Cell }) {
  if (!c || c[1] === 0) return <td />;
  return (
    <td>
      <b>{Math.round((100 * c[0]) / c[1])}%</b>
      <small>{c[0]}/{c[1]}</small>
    </td>
  );
}

export default function PresencePage() {
  const { presenceTable } = data;
  return (
    <main className={s.page}>
      <RecapTitle lead="Student branch" accent="Attendance" style={{ marginBottom: 40 }} />
      <div className={s.attWrap}>
        <table className={s.att}>
          <colgroup>
            <col className={s.cSb} /><col className={s.cMembers} /><col className={s.cAvg} />
            {[0, 1, 2, 3, 4].map((i) => <col key={i} className={s.cS} />)}
          </colgroup>
          <thead>
            <tr>
              <th>Student branch</th><th>Total</th><th className={s.avg}>Average</th><th>Opening</th>
              {[1, 2, 3, 4].map((n) => <th key={n}>Session {n}</th>)}
            </tr>
          </thead>
          <tbody>
            {presenceTable.map((r) => {
              const shares = r.cells.filter((c): c is number[] => !!c && c[1] > 0).map((c) => c[0] / c[1]);
              return (
                <tr key={r.sb}>
                  <td>{r.sb}</td>
                  <td>{r.members}</td>
                  {shares.length ? (
                    <td className={s.avg}><b>{Math.round((100 * shares.reduce((a, b) => a + b, 0)) / shares.length)}%</b></td>
                  ) : <td />}
                  {r.cells.map((c, i) => <PctCell key={i} c={c} />)}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
