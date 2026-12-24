type Art = { src: string; width: number; height: number };

export type Candidate = {
  sb: string;
  votes: number;
  /** Theme proposed for TSYP 15. */
  theme: string;
  /** Theme logo. Without one the name is set in type. */
  themeArt?: Art;
  /** Student branch logo. Without one the name is shown. */
  logo?: Art;
};

export const CANDIDATES: Candidate[] = [
  {
    sb: "IEEE ENIT Student Branch",
    votes: 21,
    theme: "Wonderland",
    themeArt: { src: "/wonderland-logo.png", width: 1300, height: 222 },
    logo: { src: "/enit-sb-logo.png", width: 1118, height: 285 },
  },
  {
    sb: "IEEE ESPRIT Student Branch",
    votes: 17,
    theme: "Bonds Beyond Time",
    logo: { src: "/esprit-sb-logo.webp", width: 956, height: 224 },
  },
  {
    sb: "IEEE SMU Student Branch",
    votes: 10,
    theme: "Möbius",
    themeArt: { src: "/mobius-logo.webp", width: 720, height: 650 },
    logo: { src: "/smu-sb-logo.png", width: 509, height: 132 },
  },
];
