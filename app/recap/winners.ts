/**
 * Top three of each challenge, from "TSYP14 - Score Sheet.pdf" (per-challenge
 * score columns, highest first). The SAC challenge has no column in that sheet.
 */
export interface Podium {
  team: string;
  sb?: string;
  score?: number;
  /** Shown place when it is not the row's position, e.g. joint 1st places. */
  place?: number;
  /** Which part of the challenge it won, when a challenge had several. */
  layer?: string;
}

export const WINNERS: Record<string, Podium[]> = {
  // SMU (21.25) removed from this ranking by the organizers.
  "challenge-1": [
    { team: "ENSIT", sb: "Higher National Engineering School of Tunis", score: 23.55 },
    { team: "ENIT", sb: "Ecole Nationale D'Ingenieurs De Tunis", score: 20.65 },
    { team: "Sup'Com", sb: "Higher School of Communication of Tunis", score: 19.92 },
  ],
  "challenge-2": [
    { team: "ENIT", sb: "Ecole Nationale D'Ingenieurs De Tunis", score: 25.1 },
    { team: "ESPRIT", sb: "Private Higher School of Engineering & Technology", score: 23.71 },
    { team: "ENSIT", sb: "Higher National Engineering School of Tunis", score: 22.73 },
    { team: "SMU", sb: "South Mediterranean University" },
  ],
  "challenge-3": [
    { team: "EniCarthage", sb: "National Engineering School of Carthage", score: 24.53 },
    { team: "ENSIT", sb: "Higher National Engineering School of Tunis", score: 24.33 },
    { team: "ENIT", sb: "Ecole Nationale D'Ingenieurs De Tunis", score: 24.23 },
    { team: "EPI", sb: "International Multidisciplinary School" },
  ],
  // The CS challenge had three layers (Twin, City Brain, Guardian), each with its own winner; Twin was a tie.
  "challenge-4": [
    { team: "Sup'Com", sb: "Higher School of Communication of Tunis", place: 1, layer: "City Brain layer" },
    { team: "ESPRIT", sb: "Private Higher School of Engineering & Technology", place: 1, layer: "Guardian layer" },
    { team: "SMU", sb: "South Mediterranean University", place: 1, layer: "Twin layer" },
    { team: "Enet'Com", sb: "National School of Electronics & Telecoms of Sfax", place: 1, layer: "Twin layer" },
  ],
  "challenge-5": [
    { team: "INSAT", sb: "National Institute of Applied Sciences & Technology", score: 23.23 },
    { team: "ESPRIT", sb: "Private Higher School of Engineering & Technology", score: 23.03 },
    { team: "Sup'Com", sb: "Higher School of Communication of Tunis", score: 22.8 },
  ],
  "challenge-6": [
    { team: "ISTMT", sb: "Higher Institute of Medical Tech of Tunis", score: 27.44 },
    { team: "Sup'Com", sb: "Higher School of Communication of Tunis", score: 26.59 },
    { team: "ENIT", sb: "Ecole Nationale D'Ingenieurs De Tunis", score: 26.1 },
  ],
  "challenge-7": [
    { team: "EPI", sb: "International Multidisciplinary School", score: 25.94 },
    { team: "FSS", sb: "Faculty of Sciences of Sfax", score: 25.32 },
    { team: "ENSI", sb: "National School of Computer Science", score: 25.23 },
  ],
  "challenge-8": [
    { team: "Sup'Com", sb: "Higher School of Communication of Tunis", score: 28.39 },
    { team: "ENIM", sb: "National Engineering School of Monastir", score: 28.15 },
    { team: "SMU", sb: "South Mediterranean University", score: 27.4 },
  ],
  "challenge-9": [
    { team: "ENISo", sb: "National Engineering School of Sousse", score: 25.88 },
    { team: "SMU", sb: "South Mediterranean University", score: 25.13 },
    { team: "ENIT", sb: "Ecole Nationale D'Ingenieurs De Tunis", score: 24.75 },
  ],
};
