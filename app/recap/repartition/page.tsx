import type { Metadata } from "next";
import Repartition from "./Repartition";

export const metadata: Metadata = { title: "Hotel & Booth Repartition | TSYP 14 Recap" };

export default function Page() {
  return <Repartition />;
}
