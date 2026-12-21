import type data from "../recap-data.json";

export type Assignment = (typeof data)["circle"][number];

/** Stand number on the hall plan, or null for a branch without a stand. */
export const standOf = (a: Assignment) => (a.booth ? Number(a.booth) : null);

/** One colour per hotel, used on the wheel, the cards, the table and the hall plan. */
export const HOTEL_COLOR: Record<string, string> = {
  "Diar Medina": "#b9a6e8",
  "TMK flora park": "#d9a5bd",
  Mehari: "#8fa8d6",
};
export const colorOf = (a: Assignment) => HOTEL_COLOR[a.hotel] ?? "#b9a6e8";
