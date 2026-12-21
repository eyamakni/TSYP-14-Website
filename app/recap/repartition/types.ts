import type data from "../recap-data.json";

export type Assignment = (typeof data)["circle"][number];

/** Stand number on the hall plan, or null for a branch without a stand. */
export const standOf = (a: Assignment) => (a.booth ? Number(a.booth) : null);

/** One colour per hotel, used on the wheel, the cards, the table and the hall plan. */
export const HOTEL_COLOR: Record<string, string> = {
  "Diar Medina": "#a855f7",
  "TMK flora park": "#ec4899",
  Mehari: "#6366f1",
};
export const colorOf = (a: Assignment) => HOTEL_COLOR[a.hotel] ?? "#a855f7";
