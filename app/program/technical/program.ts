/* ------------------------------------------------------------------ */
/*  TSYP XIV – Technical program data                                   */
/*  Edit titles / speakers / rooms here only. The page renders this.    */
/* ------------------------------------------------------------------ */

/* ---------- Venues ---------- */

/**
 * Every room, in display order, grouped by hotel and bloc.
 * Sessions are always listed in this order, so a room keeps the same
 * position from one slot to the next.
 * A session's `room` must be one of these names (TypeScript checks it).
 */
export const VENUES = [
  {
    id: "diar-el-medina",
    name: "Hotel Diar El Medina",
    blocs: [
      {
        name: "Cesar Bloc",
        rooms: [
          "Cesar 1",
          "Cesar 2",
          "Cesar 3",
          "Cesar 4",
          "Cesar 5",
          "Cesar 6",
          "Cesar 7",
          "Cesar 8",
          "Cesar Amphitheater",
          "Neptune",
          "Jupiter",
          "Diane",
        ],
      },
      {
        name: "Hannibal Bloc",
        rooms: [
          "Palmier",
          "Figuier",
          "Laurier",
          "Jasmin",
          "Oliver",
          "Hannibal Congress Room",
        ],
      },
    ],
  },
  {
    id: "el-mehari",
    name: "Hotel El Mehari",
    blocs: [
      // Both rooms host AWS Community Day all day: the heading says it once
      {
        name: "AWS Community Day",
        rooms: ["Sidi Bou Said Room", "Kairouane Room"],
      },
      {
        name: "NVIDIA Program",
        rooms: ["Sfax Room"],
      },
    ],
  },
  {
    id: "other",
    name: "Other locations",
    blocs: [
      {
        name: null,
        rooms: ["Figaec Aero", "Adwya"],
      },
    ],
  },
] as const;

export type Venue = (typeof VENUES)[number];
export type RoomName = Venue["blocs"][number]["rooms"][number];

/* ---------- Sessions ---------- */

export type SessionTag =
  | "AOTN"
  | "Workshop"
  | "Talk"
  | "Panel"
  | "Roundtable"
  | "Mentorship"
  | "Forum"
  | "Challenge"
  | "Industrial Visit"
  | "Meetup";

/** Colour groups for session tags. Each tag belongs to one category. */
export const CATEGORIES = [
  { id: "aotn", label: "Noosphere Forum", tags: ["AOTN"] },
  { id: "workshop", label: "Workshops", tags: ["Workshop"] },
  {
    id: "talk",
    label: "Talks & panels",
    tags: ["Talk", "Panel", "Roundtable", "Mentorship"],
  },
  { id: "forum", label: "Forums", tags: ["Forum"] },
  { id: "challenge", label: "Challenges", tags: ["Challenge"] },
  {
    id: "visit",
    label: "Visits & meetups",
    tags: ["Industrial Visit", "Meetup"],
  },
] as const satisfies readonly {
  id: string;
  label: string;
  tags: readonly SessionTag[];
}[];

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const categoryOf = (tag: SessionTag): CategoryId =>
  CATEGORIES.find((c) => (c.tags as readonly SessionTag[]).includes(tag))!
    .id;

export type SessionPart = {
  title: string;
  speaker?: string;
  time?: string;
};

export type Session = {
  title: string;
  room: RoomName;
  tag: SessionTag;
  speaker?: string;
  /** Only when the talk covers part of its slot, e.g. "9:00 – 9:30 AM". */
  time?: string;
  /** Several talks grouped inside one session. */
  parts?: SessionPart[];
};

/* ---------- Day 2 – parallel sessions ---------- */

const SLOT_1: Session[] = [
  { title: "Architects of the Noosphere Forum (1/4)", room: "Hannibal Congress Room", tag: "AOTN" },
  {
    title: "Next-Gen Cybersecurity: Skills, Careers & Opportunities in the AI Era",
    room: "Cesar 4",
    speaker: "Wajih Ltaief",
    tag: "Workshop",
  },
  {
    title: "Energy & Sustainability – ENERWISE: Energy Optimization & Carbon Accounting (1/2)",
    room: "Cesar 7",
    speaker: "Khaled Mhamdi",
    tag: "Workshop",
  },
  {
    title: "Ace your Job Interview",
    room: "Cesar Amphitheater",
    speaker: "Faten Ayari & Ahlem Amdouni",
    tag: "Talk",
  },
  { 
    title: "Beyond Membership: Your IEEE CS Journey", 
    room: "Neptune",
    speaker:"Mohamed Mahdi Bradai", 
    tag: "Talk" 
  },
  {
    title: "Labo Médis : Processus Innovateur (1/2)",
    room: "Jupiter",
    speaker: "Dr. Salim Ouertani",
    tag: "Workshop",
  },
  {
    title: "Signal Processing: Research, Applications, and Emerging Opportunities",
    room: "Palmier",
    speaker: "Prof. Maha Charfeddine & Prof. Boudour Ammar & Prof. Hela Lajmi",
    tag: "Talk",
  },
  {
    title: "How Climate Decisions Are Made: From Global Negotiations to National Targets",
    room: "Figuier",
    speaker: "Hela Bouallegue",
    tag: "Talk",
  },
  {
    title: "Designing High-Performance Retrieval Pipelines",
    room: "Laurier",
    speaker: "Hafedh Hichri",
    tag: "Workshop",
  },
  {
    title: "Inside the Chip: A Beginner's Guide to Digital Hardware Design",
    room: "Jasmin",
    speaker: "Raef Ben Jeddou",
    tag: "Workshop",
  },
  {
    title: "Opening Keynote: AWS Community",
    room: "Sidi Bou Said Room",
    speaker: "Ilias Papachristos",
    time: "9:00 – 9:30 AM",
    tag: "Talk",
  },
  {
    title: "From Data to Intelligence: Building the Future with Machine Learning on AWS",
    room: "Sidi Bou Said Room",
    speaker: "Khouloud Ghabi",
    time: "9:30 – 10:30 AM",
    tag: "Talk",
  },
  {
    title: "Are LLMs the Future of Modelling Human Decisions?",
    room: "Kairouane Room",
    speaker: "Rim Taallah",
    tag: "Workshop",
  },
  {
    title: "Building LLM Applications with Prompt Engineering (1/3)",
    room: "Sfax Room",
    speaker: "Dr. Amal Jlassi",
    tag: "Workshop",
  },
  { title: "IES Forum (1/2)", room: "Oliver", tag: "Forum" },
  { title: "Industrial Visit 1", room: "Figaec Aero", tag: "Industrial Visit" },
  { title: "Challenge: AESS - RAS", room: "Cesar 1", tag: "Challenge" },
  { title: "Challenge: CAS and RFID", room: "Cesar 2", tag: "Challenge" },
  { title: "Challenge: PES & IES", room: "Cesar 3", tag: "Challenge" },
];

const SLOT_2: Session[] = [
  { title: "Architects of the Noosphere Forum (2/4)", room: "Hannibal Congress Room", tag: "AOTN" },
  { title: "IEEE Keyboard Typing Marathon: Mini-Contest & Info Session", room: "Cesar 1",speaker:"Lina Labidi", tag: "Challenge" },
  {
    title: "Building a Grid that can Take the Heat (IEEE YP Climate & Sustainability Subcommittee)",
    room: "Cesar 4",
    speaker: "Zainab Abdelrazzak",
    tag: "Workshop",
  },
  {
    title: "Toward Physical AI: Humanoid Robotics",
    room: "Cesar 6",
    speaker: "Mahdi Zayet & Mohamed Aziz Chouaibi",
    tag: "Workshop",
  },
  {
    title: "Energy & Sustainability – ENERWISE: Energy Optimization & Carbon Accounting (2/2)",
    room: "Cesar 7",
    speaker: "Khaled Mhamdi",
    tag: "Workshop",
  },
  { title: "Inside IEEE Tunisia TAC", room: "Cesar Amphitheater", speaker: "Mohamed Ali Zormati", tag: "Talk" },
  { 
    title: "The Pitch Lab", 
    room: "Neptune",
    speaker:"CS SYP Symposium Committee", 
    tag: "Talk" 
  },
  {
    title: "Ethical principles to Responsible Practice",
    room: "Palmier",
    speaker: "Khaoula Ben Ali",
    tag: "Workshop",
  },
  {
    title: "Labo Médis : Profiling (2/2)",
    room: "Jupiter",
    speaker: "Dr. Salim Ouertani",
    tag: "Workshop",
  },
  {
    title: "Learning From Failure: What Startups Teach Us Before We Build",
    room: "Figuier",
    speaker: "Hela Bouallegue & Raef Ben Jeddou",
    tag: "Workshop",
  },
    {
    title: "Vibecoding your portfolio",
    room: "Jasmin",
    speaker: "Maissa Daas",
    tag: "Workshop",
  },
  {
    title: "Interpersonal Communication",
    room: "Laurier",
    speaker: "Abdelaziz Mediouni",
    tag: "Workshop",
  },
  {
    title: "Create Your Own Role-Playing Game with Agentic AI Using Strands Agents",
    room: "Sidi Bou Said Room",
    speaker: "Arnaud Jean",
    time: "11:00 AM – 12:00 PM",
    tag: "Workshop",
  },
  {
    title: "Konoha Academy: Where the World of Naruto Meets AWS",
    room: "Sidi Bou Said Room",
    speaker: "Ferdaws Ksiksi",
    time: "12:00 – 12:30 PM",
    tag: "Workshop",
  },
  {
    title: "From Laptop LangGraph to Production on AWS (Bedrock AgentCore + Serverless)",
    room: "Kairouane Room",
    speaker: "Rakia Ben Sassi",
    tag: "Workshop",
  },
  {
    title: "Building LLM Applications with Prompt Engineering (2/3)",
    room: "Sfax Room",
    speaker: "Dr. Amal Jlassi",
    tag: "Workshop",
  },
  { title: "IES Forum (2/2)", room: "Oliver", tag: "Forum" },
  { title: "Challenge: WIE & TEMS & Entrepreneurship", room: "Cesar 2", tag: "Challenge" },
  {
    title:
      "Challenge: IEEE SIGHT Tunisia Section Group / CEDA Tunisia Section / Systems Council Tunisia Section",
      room: "Cesar 3",
      tag: "Challenge",
  },
  { title: "Challenge: YP AG, CS Chapter, CN AG, AI, Cyber", room: "Cesar 8", tag: "Challenge" },
];

const SLOT_3: Session[] = [
  { title: "Architects of the Noosphere Forum (3/4)", room: "Hannibal Congress Room", tag: "AOTN" },
  {
    title: "From Concept to Connected Embedded Platform: Hardware & Wireless Connectivity",
    room: "Cesar 4",
    speaker: "Amine Guesmi",
    tag: "Workshop",
  },
  {
    title: "From Model to Production: Building Scalable and Reliable AI Systems with MLOps",
    room: "Cesar 6",
    speaker: "Imen Selmi",
    tag: "Workshop",
  },
  {
    title: "Building an Autonomous Mobile Robot (1/2)",
    room: "Cesar 7",
    speaker: "Montassar Hamza",
    tag: "Workshop",
  },
  {
    title: "Engineering careers in the age of AI",
    room: "Cesar Amphitheater",
    speaker: "TAC Tunisia",
    tag: "Talk",
  },
  {
    title: "SIGHT SPARK: Igniting Ideas, Connecting Innovators, Empowering Humanity",
    room: "Neptune",
    speaker: "Amira Ouerfelli",
    tag: "Talk",
  },
  {
    title: "From Seeing to Reasoning: The Evolution of Vision AI toward Agentic Intelligence",
    room: "Palmier",
    speaker: "Prof. Yousri Kessentini",
    tag: "Talk",
  },
  {
    title: "From ideas to impact in the Noosphere",
    room: "Figuier",
    speaker: "Tasnim Chiboub",
    tag: "Talk",
  },
  {
    title: "IT Consulting: Agility in the Age of AI",
    room: "Laurier",
    speaker: "Ghalia Ben Jemia",
    tag: "Workshop",
  },
  { title: "Region 8 SAC", room: "Jasmin", speaker: "Ala Chalghaf", tag: "Talk" },
  {
    title: "Business Intelligence on AWS: From Data to Decisions",
    room: "Sidi Bou Said Room",
    speaker: "Houria El Ghoul",
    time: "2:30 – 3:30 PM",
    tag: "Workshop",
  },
  {
    title: "From AI to Generative AI and AI Agents: Building the Next Generation of Intelligent Systems",
    room: "Sidi Bou Said Room",
    speaker: "Sameh Horri",
    time: "3:30 – 4:00 PM",
    tag: "Workshop",
  },
  {
    title: "AI Coding Best Practices",
    room: "Kairouane Room",
    speaker: "Abderrahmen Brinis",
    tag: "Workshop",
  },
  {
    title: "Building LLM Applications with Prompt Engineering (3/3)",
    room: "Sfax Room",
    speaker: "Dr. Amal Jlassi",
    tag: "Workshop",
  },
  {
    title: "Counselor and Students Leader Forum (IEEE SAC TN)",
    room: "Oliver",
    speaker: "IEEE Tunisia Student Activities Committee",
    tag: "Forum",
  },
  { title: "IAS Challenge", room: "Cesar 2", tag: "Challenge" },
  { title: "Industrial Visit 2", room: "Adwya", tag: "Industrial Visit" },
  { title: "Cabinguard ADI Challenge", room: "Cesar 3", tag: "Challenge" },
  { title: "Challenge: GRSS – Ground Truth Under Attack", room: "Cesar 8", tag: "Challenge" },
];

const SLOT_4: Session[] = [
  { title: "Architects of the Noosphere Forum (4/4)", room: "Hannibal Congress Room", tag: "AOTN" },
  {
    title: "Insurance Unlocked: Innovation, Agentic Al & Emerging Opportunities",
    room: "Cesar 6",
    speaker: "Helmi Jebali",
    tag: "Roundtable",
  },
  {
    title: "IEEE IAS Leadership & Career Roundtable",
    room: "Cesar 8",
    speaker: "IAS Tunisia",
    tag: "Roundtable",
  },
  { title: "AESS Mentorship (2 hours)", room: "Cesar 4", speaker: "AESS Tunisia", tag: "Mentorship" },
  {
    title: "Design Thinking",
    room: "Palmier",
    speaker: "Ibtissem Mallouche",
    tag: "Workshop",
  },
  {
    title: "Hack the Future: Intelligent, Programmable and Secure Networks from 5G to 6G",
    room: "Cesar Amphitheater",
    speaker: "Habib Cherif & Rayen Dammak",
    tag: "Talk",
  },
  {
    title: "Engineer to Leader (E2L)",
    room: "Neptune",
    speaker: "Iraqi Ali",
    tag: "Workshop",
  },
  {
    title: "Talk (MTTS Session)",
    room: "Figuier",
    speaker: "Dr. Zied Bouida",
    tag: "Talk",
  },
  {
    title: "From Prompt to Prefab: Game Dev with Unity and AI",
    room: "Laurier",
    speaker: "Marouen Khadhar",
    tag: "Workshop",
  },
  {
    title: "AI in SRE: Engineering the Future of Reliable Operations",
    room: "Jasmin",
    speaker: "Mohamed Salah Naija",
    tag: "Workshop",
  },
  {
    title: "WIE Panel: Beyond Technical Excellence: Building Leadership, Confidence, and Impact",
    room: "Oliver",
    speaker: "Prof. Winnie YE & Rim Cherif & Prof. Ryma Abassi",
    tag: "Panel",
  },
  {
    title: "AWS Fundamentals",
    room: "Sidi Bou Said Room",
    speaker: "Mahdi Ben Fredj",
    tag: "Workshop",
  },
  {
    title: "From Prompt to Product: Build Your SaaS with Vibe Coding and AI",
    room: "Kairouane Room",
    speaker: "Mohamed Dridi",
    tag: "Workshop",
  },
  { title: "YP Meetup", room: "Cesar 1", tag: "Meetup" },
];

/* ---------- Days ---------- */

export type ProgramItem = {
  time: string;
  title: string;
  /** "break" items (meals, breaks) are shown muted. */
  kind?: "break";
  sessions?: Session[];
};

export type ProgramDay = {
  id: string;
  label: string;
  shortDate: string;
  dateLabel: string;
  title: string;
  items: ProgramItem[];
};

export const SESSIONS_TITLE =
  "Workshops, Technical Challenge Pitching & Noosphere Forum";

export const PROGRAM_DAYS: ProgramDay[] = [
  {
    id: "day-1",
    label: "Day 1",
    shortDate: "Mon 14 Dec",
    dateLabel: "Monday, 14 December 2026",
    title: "Arrival, Opening & Networking",
    items: [
      { time: "8:00 AM – 12:00 PM", title: "Check-in & Booth Setup" },
      { time: "1:30 PM – 5:00 PM", title: "Opening Ceremony" },
      { time: "5:00 PM – 5:30 PM", title: "Networking Break", kind: "break" },
      { time: "5:30 PM – 7:30 PM", title: "Job Fair" },
      { time: "7:30 PM – 9:30 PM", title: "Dinner", kind: "break" },
      { time: "9:30 PM – 12:00 AM", title: "Networking Night & Surprise Challenge" },
    ],
  },
  {
    id: "day-2",
    label: "Day 2",
    shortDate: "Tue 15 Dec",
    dateLabel: "Tuesday, 15 December 2026",
    title: "Workshops, Challenges & Awards",
    items: [
      { time: "7:00 AM – 8:30 AM", title: "Breakfast", kind: "break" },
      { time: "9:00 AM – 10:30 AM", title: "Parallel sessions", sessions: SLOT_1 },
      { time: "10:30 AM – 11:00 AM", title: "Networking Break", kind: "break" },
      { time: "11:00 AM – 12:30 PM", title: "Parallel sessions", sessions: SLOT_2 },
      { time: "12:30 PM – 2:00 PM", title: "Networking Break", kind: "break" },
      { time: "2:30 PM – 4:00 PM", title: "Parallel sessions", sessions: SLOT_3 },
      { time: "4:00 PM – 4:30 PM", title: "Networking Break", kind: "break" },
      { time: "4:30 PM – 6:00 PM", title: "Parallel sessions", sessions: SLOT_4 },
      { time: "6:00 PM – 7:00 PM", title: "Transition Break", kind: "break" },
      { time: "7:00 PM – 8:30 PM", title: "Dinner", kind: "break" },
      { time: "9:00 PM – 12:00 AM", title: "Awards Ceremony" },
    ],
  },
  {
    id: "day-3",
    label: "Day 3",
    shortDate: "Wed 16 Dec",
    dateLabel: "Wednesday, 16 December 2026",
    title: "Finals, Voting & Closing",
    items: [
      { time: "7:00 AM – 9:00 AM", title: "Breakfast & Check-out", kind: "break" },
      { time: "9:30 AM – 10:30 AM", title: "Tunisia Section Awards" },
      { time: "10:30 AM – 12:30 PM", title: "Three Finalists Pitching, Q&A & Voting" },
      { time: "12:30 PM – 12:50 PM", title: "Winner Announcement" },
      { time: "12:50 PM – 1:00 PM", title: "Closing Word" },
    ],
  },
];

/* ---------- Helpers ---------- */

export type RoomGroup<T> = { room: RoomName; items: T[] };
export type BlocGroup<T> = { name: string | null; rooms: RoomGroup<T>[] };
export type VenueGroup<T> = {
  id: string;
  name: string;
  blocs: BlocGroup<T>[];
  count: number;
};

/** Groups items by hotel → bloc → room, in VENUES order. Empty rooms are dropped. */
export function groupByVenue<T>(
  items: T[],
  roomOf: (item: T) => RoomName,
): VenueGroup<T>[] {
  return VENUES.map((venue) => {
    const blocs = venue.blocs
      .map((bloc) => ({
        name: bloc.name as string | null,
        rooms: (bloc.rooms as readonly RoomName[])
          .map((room) => ({
            room,
            items: items.filter((item) => roomOf(item) === room),
          }))
          .filter((r) => r.items.length > 0),
      }))
      .filter((b) => b.rooms.length > 0);

    const count = blocs.reduce(
      (n, b) => n + b.rooms.reduce((m, r) => m + r.items.length, 0),
      0,
    );

    return { id: venue.id, name: venue.name, blocs, count };
  }).filter((v) => v.count > 0);
}
