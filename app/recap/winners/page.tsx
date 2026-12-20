import type { Metadata } from "next";
import ChallengesGrid from "@/components/program/ChallengesGrid";

export const metadata: Metadata = { title: "Challenge Winners | TSYP 14 Recap" };

export default function WinnersPage() {
  return <ChallengesGrid winnersMode />;
}
