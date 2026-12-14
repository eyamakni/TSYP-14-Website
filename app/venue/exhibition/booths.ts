/* ------------------------------------------------------------------ */
/*  TSYP XIV – Exhibition floor plan data                               */
/*  Edit booth names here. The plan is a diagram, not to scale: it      */
/*  keeps where everything is (walls, halls, rows, order of stands)     */
/*  and draws every booth large enough to read.                         */
/* ------------------------------------------------------------------ */

export type BoothKind = "sponsor" | "ieee" | "branch" | "startup" | "gallery";

export type Booth = {
  id: string;
  name: string;
  /** Longer name shown in the details and the list. */
  full?: string;
  kind: BoothKind;
  /** Stand number from the organizers' plan (student branches). */
  num?: number;
  area: string;
  /** A table without a partition (RAS). */
  table?: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
};

export const KINDS: { id: BoothKind; label: string }[] = [
  { id: "branch", label: "Student branches" },
  { id: "ieee", label: "IEEE societies & units" },
  { id: "sponsor", label: "Sponsors & partners" },
  { id: "startup", label: "Startups" },
  { id: "gallery", label: "Booth Gallery" },
];

/* ---------- Canvas ---------- */

export const VIEWBOX = { x: 0, y: 0, w: 1260, h: 600 };

const PAD = 16;
const GAP = 4;

/** Where each zone sits on the diagram, west → east. */
export const ZONES = {
  north: { x: PAD, y: PAD, w: VIEWBOX.w - 2 * PAD, h: 44 },
  avenue: { y: 72, h: 34 },
  restos: { x: PAD, y: 118, w: 72, h: 466 },
  expo2: { x: 100, y: 118, w: 280, h: 466 },
  carthage: { x: 392, y: 118, w: 46, h: 466 },
  expo1: { x: 450, y: 118, w: 746, h: 466 },
  arc: { x: 1208, y: 118, w: 36, h: 466 },
};

/* ---------- North wall (Passage Avenue Jules César) ---------- */

type NorthItem =
  | { door: true }
  | { name: string; size: number; kind: BoothKind; full?: string };

/** West → east, as on the organizers' plan. `size` is the stand length in metres. */
const NORTH_ITEMS: NorthItem[] = [
  { door: true },
  { name: "YP", size: 2.78, kind: "ieee", full: "IEEE Young Professionals" },
  { name: "HTB", size: 3.72, kind: "ieee", full: "IEEE Humanitarian Technologies Board" },
  { name: "AESS", size: 2.78, kind: "ieee", full: "IEEE Aerospace and Electronic Systems Society" },
  { door: true },
  { name: "EPS", size: 1.86, kind: "ieee", full: "IEEE Electronics Packaging Society" },
  { door: true },
  { name: "CS", size: 2.78, kind: "ieee", full: "IEEE Computer Society" },
  { name: "IAS", size: 2.78, kind: "ieee", full: "IEEE Industry Applications Society" },
  { name: "MTT-S", size: 2.78, kind: "ieee", full: "IEEE Microwave Theory and Technology Society" },
  { door: true },
  { name: "KTM", size: 2.78, kind: "ieee", full: "IEEE Keyboard Typing Marathon" },
  { name: "IES", size: 3.72, kind: "ieee", full: "IEEE Industrial Electronics Society" },
  { door: true },
  { name: "FelCloud", size: 1.86, kind: "sponsor" },
  { name: "TAC", size: 3.72, kind: "ieee", full: "IEEE Tunisia Technical Activities Committee" },
  { name: "Stand Medina", size: 4, kind: "sponsor" },
];

const DOOR_SIZE = 1.6;
/** Not to scale: short stands get a bit more room so their names fit. */
const MIN_SIZE = 2.4;

const northLayout = (() => {
  const { x, y, w, h } = ZONES.north;
  const sizeOf = (it: NorthItem) => ("door" in it ? DOOR_SIZE : Math.max(it.size, MIN_SIZE));
  const units = NORTH_ITEMS.reduce((sum, it) => sum + sizeOf(it), 0);
  const scale = (w - GAP * (NORTH_ITEMS.length - 1)) / units;
  let cx = x;
  const booths: Booth[] = [];
  const doors: { x: number; y: number; w: number; h: number }[] = [];
  for (const it of NORTH_ITEMS) {
    const iw = sizeOf(it) * scale;
    if ("door" in it) doors.push({ x: cx, y, w: iw, h });
    else
      booths.push({
        id: `north-${it.name.toLowerCase().replace(/\W+/g, "-")}`,
        name: it.name,
        full: it.full,
        kind: it.kind,
        area: "North wall, along Avenue Jules César",
        x: cx,
        y,
        w: iw,
        h,
      });
    cx += iw + GAP;
  }
  return { booths, doors };
})();

/** Doors in the north wall, kept free. */
export const DOORS = northLayout.doors;

/* ---------- Expo 1: three back-to-back rows of student branches ---------- */

const CELL_W = 58;
const CELL_H = 36;
const ODC_W = 82;
/** Space between the big booths stacked at the west end (IIT, Medis, MAE, GOMYCODE). */
const BIG_SPACE = 12;
/** Big booths at both ends of Row 1: IIT (west, Medis below it) and ODC (east). */
/** Aisle between the student branch rows and the sponsors' big booths. */
const SPONSOR_GAP = 12;
const ENDS_X =
  ZONES.expo1.x + (ZONES.expo1.w - (ODC_W + SPONSOR_GAP + 9 * CELL_W + SPONSOR_GAP + ODC_W)) / 2;
const ROWS_X = ENDS_X + ODC_W + SPONSOR_GAP;

type Cell = [num: number | null, name: string, kind?: BoothKind, cols?: number, full?: string];

/** Each line lists its stands west → east. A 2.78 m stand takes 1.5 cells. */
const ROWS: { label: string; y: number; cells: [Cell[], Cell[]] }[] = [
  {
    label: "Row 1",
    y: 160,
    cells: [
      [
        [9, "ISET Com"], [8, "INSAT"], [7, "EPS"], [6, "ENICAR"], [5, "FSS"],
        [4, "ISET ZG"], [3, "ISET Bizerte"], [2, "ENSIT"], [1, "ENIG"],
      ],
      [
        [18, "TBS"], [17, "ISET Kairouan"], [16, "ISIMS"], [15, "ISET Radès"], [14, "FSB"],
        [13, "ISSATm"], [12, "SMU"], [11, "ENSI"], [10, "ENISo"],
      ],
    ],
  },
  {
    label: "Row 2",
    y: 290,
    cells: [
      [
        [27, "EPM"], [26, "ISSATso"], [25, "HIDE"], [24, "ESSTHS"], [23, "ENIT"],
        [22, "ENIS"], [21, "ISIMA"], [20, "Horizon"], [19, "UIK"],
      ],
      [
        [36, "TEK-UP"], [35, "ENETCOM"], [34, "iTEAM"], [33, "ISGIS"], [32, "ISG"],
        [31, "SUPCOM"], [30, "ISIMM"], [29, "ISTMT"], [28, "FSM"],
      ],
    ],
  },
  {
    label: "Row 3",
    y: 420,
    cells: [
      [
        [45, "FST"], [44, "ESCS Sfax"], [43, "ESPRIT"], [42, "FSEG Sfax"], [41, "ISTIC"],
        [40, "ISIMG"], [39, "ENIB"], [38, "ENSTAB"], [37, "EPI"],
      ],
      [
        [null, "", "sponsor"], // free: GOMYCODE moved to a big booth below MAE
        [null, "", "sponsor", 1], // free: Medis moved to a big booth at the start of Row 1
        [null, "", "sponsor", 1.5], // free: MAE moved to a big booth below Medis
        [null, "", "sponsor", 1.5], // free: IIT moved to the big booth at the start of Row 1
        [49, "IIT"],
        [48, "ISI"], [47, "ENIM"], [46, "ISET Nabeul"],
      ],
    ],
  },
];

const EXPO_1: Booth[] = ROWS.flatMap(({ label, y, cells }) =>
  cells.flatMap((line, side) => {
    let col = 0;
    return line.flatMap(([num, name, kind = "branch", cols = 1, full]) => {
      // An empty name keeps the space free (no booth drawn)
      if (!name) {
        col += cols;
        return [];
      }
      const booth: Booth = {
        id: `${label}-${side}-${col}`.toLowerCase().replace(/\s+/g, "-"),
        name,
        full,
        kind,
        num: num ?? undefined,
        area: `Expo 1, ${label}`,
        x: ROWS_X + col * CELL_W + 1,
        y: y + side * CELL_H + (side ? 1 : 0),
        w: cols * CELL_W - 2,
        h: CELL_H - 1,
      };
      col += cols;
      return booth;
    });
  }),
);

export const ROW_LABELS = ROWS.map(({ label, y }) => ({ label, x: ROWS_X, y: y - 12 }));

/** IIT's big booth mirrors ODC's, at the west end of Row 1. */
const IIT: Booth = {
  id: "iit",
  name: "IIT",
  full: "IIT, North American Private University",
  kind: "sponsor",
  area: "Expo 1, start of Row 1",
  x: ENDS_X,
  y: 160,
  w: ODC_W,
  h: 2 * CELL_H,
};

/** Medis' big booth, right below IIT's. */
const MEDIS: Booth = {
  id: "medis",
  name: "Medis",
  full: "Laboratoires Medis",
  kind: "sponsor",
  area: "Expo 1, west end, below IIT",
  x: ENDS_X,
  y: 160 + 2 * CELL_H + BIG_SPACE,
  w: ODC_W,
  h: 2 * CELL_H,
};

/** MAE's big booth, right below Medis'. */
const MAE: Booth = {
  id: "mae",
  name: "MAE",
  full: "Assurances MAE",
  kind: "sponsor",
  area: "Expo 1, west end, below Medis",
  x: ENDS_X,
  y: 160 + 2 * (2 * CELL_H + BIG_SPACE),
  w: ODC_W,
  h: 2 * CELL_H,
};

/** GOMYCODE's big booth, right below MAE's. */
const GOMYCODE: Booth = {
  id: "gomycode",
  name: "GOMYCODE",
  kind: "sponsor",
  area: "Expo 1, west end, below MAE",
  x: ENDS_X,
  y: 160 + 3 * (2 * CELL_H + BIG_SPACE),
  w: ODC_W,
  h: 2 * CELL_H,
};

const ODC: Booth = {
  id: "odc",
  name: "ODC",
  full: "Orange Digital Center",
  kind: "sponsor",
  area: "Expo 1, end of Row 1",
  x: ROWS_X + 9 * CELL_W + SPONSOR_GAP,
  y: 160,
  w: ODC_W,
  h: 2 * CELL_H,
};

/* ---------- South wall of Expo 1 ---------- */

const SOUTH_Y = ZONES.expo1.y + ZONES.expo1.h - CELL_H - 10;
const southX = (i: number, gapAfterRas = 0) => ROWS_X + 2 * CELL_W + i * CELL_W + gapAfterRas;

const SOUTH_WALL: Booth[] = [
  { id: "grss", name: "GRSS", full: "IEEE Geoscience and Remote Sensing Society", kind: "ieee", area: "Expo 1, south wall", x: southX(-2, -24), y: SOUTH_Y, w: CELL_W - 2, h: CELL_H - 1 },
  { id: "pes", name: "PES", full: "IEEE Power & Energy Society", kind: "ieee", area: "Expo 1, south wall", x: southX(-1, -24), y: SOUTH_Y, w: CELL_W - 2, h: CELL_H - 1 },
  { id: "ras-1", name: "RAS", full: "IEEE Robotics and Automation Society", kind: "ieee", area: "Expo 1, south wall", table: true, x: southX(0), y: SOUTH_Y, w: CELL_W - 2, h: CELL_H - 1 },
  { id: "ras-2", name: "RAS", full: "IEEE Robotics and Automation Society", kind: "ieee", area: "Expo 1, south wall", table: true, x: southX(1), y: SOUTH_Y, w: CELL_W - 2, h: CELL_H - 1 },
  { id: "sps", name: "SPS", full: "IEEE Signal Processing Society", kind: "ieee", area: "Expo 1, south wall", x: southX(2, 24), y: SOUTH_Y, w: CELL_W - 2, h: CELL_H - 1 },
  { id: "tems", name: "TEMS", full: "IEEE Technology and Engineering Management Society", kind: "ieee", area: "Expo 1, south wall", x: southX(3, 24), y: SOUTH_Y, w: CELL_W - 2, h: CELL_H - 1 },
  { id: "wie", name: "WIE", full: "IEEE Women in Engineering", kind: "ieee", area: "Expo 1, south wall", x: southX(4, 24), y: SOUTH_Y, w: CELL_W - 2, h: CELL_H - 1 },
];

/* ---------- Expo 2: startup desks, by the corridor ---------- */

const DESK_W = 64;
const DESK_COLS = 4;
const DESKS_X = ZONES.expo2.x + (ZONES.expo2.w - DESK_COLS * DESK_W) / 2;

/**
 * Fill the startups in here, one line per desk, in desk order (S1 to S8).
 *   name: short label drawn on the desk (keep it short, about 10 characters)
 *   full: full name shown in the details and the list (optional)
 * Leave name empty ("") and the desk shows as "S1", "Startup desk 1", etc.
 * The desks run left to right, top to bottom:
 *   S1 S2 S3 S4
 *   S5 S6 S7 S8
 */
const STARTUP_DESKS: { name: string; full?: string }[] = [
  { name: "Instaware", full: "Instantaneous Awareness and Ware" }, // S1
  { name: "Dhawily", full: "Dhawily" }, // S2
  { name: "VOG", full: "VOG Creative Studio" }, // S3
  { name: "TCODEX", full: "TCODEX" }, // S4
  { name: "Tunisie Freelance", full: "Tunisie Freelance" }, // S5
  { name: "FABRIX", full: "FABRIX" }, // S6
  { name: "Unfrauded", full: "Unfrauded" }, // S7
  { name: "Bstech.tn", full: "Bigshop Technology" }, // S8
];

/** Eight desks in a 4 × 2 block. */
const STARTUPS: Booth[] = STARTUP_DESKS.map(({ name, full }, i) => ({
  id: `startup-${i + 1}`,
  name: name.trim() || `S${i + 1}`,
  full: full?.trim() || (name.trim() ? undefined : `Startup desk ${i + 1}`),
  kind: "startup" as const,
  area: "Expo 2",
  x: DESKS_X + (i % DESK_COLS) * DESK_W + 1,
  y: 160 + Math.floor(i / DESK_COLS) * (CELL_H + 1),
  w: DESK_W - 2,
  h: CELL_H - 1,
}));

export const STARTUPS_LABEL = { x: ZONES.expo2.x + ZONES.expo2.w / 2, y: 160 + 2 * CELL_H + 20 };
export const STARTUPS_COUNT = STARTUPS.length;

/** Booth Gallery: 3 desks wide and 4 desks tall, centred in the free space of Expo 2. */
const GALLERY_W = 3 * DESK_W - 2;
const GALLERY_H = 4 * (CELL_H + 1) - 2;
const GALLERY_TOP = STARTUPS_LABEL.y + 10;
const GALLERY_BOTTOM = ZONES.expo2.y + ZONES.expo2.h - 64;
const GALLERY: Booth = {
  id: "booth-gallery",
  name: "Booth Gallery",
  kind: "gallery",
  area: "Expo 2",
  x: ZONES.expo2.x + (ZONES.expo2.w - GALLERY_W) / 2,
  y: (GALLERY_TOP + GALLERY_BOTTOM - GALLERY_H) / 2,
  w: GALLERY_W,
  h: GALLERY_H,
};

export const BOOTHS: Booth[] = [
  ...northLayout.booths,
  ...EXPO_1,
  ODC,
  IIT,
  MEDIS,
  MAE,
  GOMYCODE,
  ...SOUTH_WALL,
  ...STARTUPS,
  GALLERY,
];
