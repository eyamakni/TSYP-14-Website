import { redirect } from "next/navigation";

// Merged into the challenges page, which now shows each challenge's winners.
export default function WinnersPage() {
  redirect("/program/challenges");
}
