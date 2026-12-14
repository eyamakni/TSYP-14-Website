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
  { title: "AOTN: Ignite the Noosphere: Ideathon with SIGHT Tunisia", room: "Hannibal Congress Room", tag: "AOTN" },
  {
    title: "Next-Gen Cybersecurity: Skills, Careers & Opportunities in the AI Era",
    room: "Cesar 4",
    speaker: "Wajih Ltaief",
    tag: "Workshop",
  },
  {
    title: "From Model to Production: Building Scalable and Reliable AI Systems with MLOps",
    room: "Cesar 6",
    speaker: "Imen Selmi",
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
    title: "Designing High-Performance Retrieval Pipelines",
    room: "Laurier",
    speaker: "Hafedh Hichri",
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
  {
    title: "IES Forum (1/2)",
    room: "Oliver",
    speaker: "IEEE IES Tunisia · Moderator: Oumayma Masmoudi",
    tag: "Forum",
    parts: [
      { time: "9:00 – 9:20 AM", title: "Introduction to IES & Hubs and Nodes" },
      {
        time: "9:30 – 10:30 AM",
        title: "Panel: IES in Action: Academia, Startups & Industry",
        speaker: "Moderator: Ahmed Rekik · Panelists: Ala Chalghaf, Chaima Bouattour & Yessmin Sallemi",
      },
    ],
  },
  { title: "Industrial Visit 1", room: "Figaec Aero", tag: "Industrial Visit" },
  { title: "Challenge AESS & RAS", room: "Cesar 1", tag: "Challenge" },
  { title: "Challenge CAS & RFID", room: "Cesar 2", tag: "Challenge" },
  { title: "Challenge PES & IES", room: "Cesar 3", tag: "Challenge" },
];

const SLOT_2: Session[] = [
  { title: "AOTN: Architects on Stage, Round 1: 4 Finalists Pitch", room: "Hannibal Congress Room", tag: "AOTN" },
  { title: "IEEE Keyboard Typing Marathon: Mini-Contest & Info Session", room: "Cesar 1",speaker:"Lina Labidi", tag: "Challenge" },
  {
    title: "Value Before Features: Why Great Engineers Fail as Startup Founders",
    room: "Cesar 4",
    speaker: "Ghazi Saddem",
    tag: "Workshop",
  },
  {
    title: "Toward Physical AI: Humanoid Robotics",
    room: "Cesar 6",
    speaker: "Mehdi Zayet & Mohamed Aziz Chouaibi",
    tag: "Workshop",
  },
  {
    title: "Energy & Sustainability – ENERWISE: Energy Optimization & Carbon Accounting (2/2)",
    room: "Cesar 7",
    speaker: "Khaled Mhamdi",
    tag: "Workshop",
  },
  { title: "Inside IEEE Tunisia Section Technical Activities", room: "Cesar Amphitheater", speaker: "Mohamed Ali Zormati & Oumayma Charrad", tag: "Talk" },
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
  {
    title: "IES Forum (2/2)",
    room: "Oliver",
    speaker: "IEEE IES Tunisia · Moderator: Oumayma Masmoudi",
    tag: "Forum",
    parts: [
      {
        time: "10:45 – 11:45 AM",
        title: "Workshop: Beyond Traditional Testing: The Rise of AI-Powered Quality Engineering",
        speaker: "Ayoub Mellouli",
      },
      { time: "11:45 AM – 12:30 PM", title: "Poster Session & Bingo Game" },
    ],
  },
  { title: "Challenge WIE, SSIT, TEMS & Entrepreneurship", room: "Cesar 2", tag: "Challenge" },
  { title: "Challenge IEEE SIGHT, CEDA & Systems Council", room: "Cesar 3", tag: "Challenge" },
  { title: "Challenge YP AG, CS Chapter & CN AG", room: "Cesar 8", tag: "Challenge" },
];

const SLOT_3: Session[] = [
  { title: "AOTN: Architects on Stage, Round 2: 4 Finalists Pitch", room: "Hannibal Congress Room", tag: "AOTN" },
  {
    title: "From Concept to Connected Embedded Platform: Hardware & Wireless Connectivity",
    room: "Cesar 4",
    speaker: "Amine Gasmi",
    tag: "Workshop",
  },
  {
    title: "Building an Autonomous Mobile Robot (1/2)",
    room: "Cesar 7",
    speaker: "Montassar Hamza",
    tag: "Workshop",
  },
  {
    title: "Engineering Careers in the Age of AI",
    room: "Cesar Amphitheater",
    speaker: "By IEEE Tunisia TAC, Panelists: Abdelaziz Mediouni & Ibtissem Malouche",
    tag: "Talk",
  },
  {
    title: "SIGHT SPARK: Igniting Ideas, Connecting Innovators, Empowering Humanity",
    room: "Palmier",
    speaker: "Amira Ouerfelli",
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
  {
    title: "Make It Happen: From Vision to Results",
    room: "Jasmin",
    speaker: "Tawfik Sallemi & Sahar Youssef",
    tag: "Workshop",
  },
  {
    title: "How Climate Decisions Are Made: From Global Negotiations to National Targets",
    room: "Neptune",
    speaker: "Hela Bouallegue",
    tag: "Talk",
  },
  {
    title: "Inside the Chip: A Beginner's Guide to Digital Hardware Design",
    room: "Cesar 6",
    speaker: "Raef Ben Jeddou",
    tag: "Workshop",
  },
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
  { title: "Challenge IAS", room: "Cesar 2", tag: "Challenge" },
  { title: "Industrial Visit 2", room: "Adwya", tag: "Industrial Visit" },
  { title: "Challenge VTS & EMBS", room: "Cesar 3", tag: "Challenge" },
  { title: "Challenge GRSS, CIS & SPS", room: "Cesar 8", tag: "Challenge" },
];

const SLOT_4: Session[] = [
  { title: "AOTN: Minds Designing Resilience, The Panel: interactive evaluation with SIGHT Tunisia", room: "Hannibal Congress Room", tag: "AOTN" },
  {
    title: "Insurance Unlocked: Innovation, Agentic AI & Emerging Opportunities",
    room: "Palmier",
    speaker: "Helmi Jebali",
    tag: "Roundtable",
  },
  {
    title: "IEEE IAS Leadership & Career Roundtable",
    room: "Cesar 8",
    speaker: "Amira Tmar",
    tag: "Roundtable",
  },
  { title: "AESS Mentorship (2 hours)", room: "Cesar 4", speaker: "AESS Tunisia", tag: "Mentorship" },
  {
    title: "Design Thinking",
    room: "Cesar 6",
    speaker: "Ibtissem Malouche",
    tag: "Workshop",
  },
  {
    title: "Building an Autonomous Mobile Robot (2/2)",
    room: "Cesar 7",
    speaker: "Montassar Hamza",
    tag: "Workshop",
  },
  {
    title: "Hack the Future: Intelligent, Programmable, and Secure Networks from 5G to 6G",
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
    title: "From Seeing to Reasoning: The Evolution of Vision AI toward Agentic Intelligence",
    room: "Figuier",
    speaker: "Prof. Yousri Kessentini",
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
    speaker: "Panelists: Prof. Winnie YE, Rim Cherif & Prof. Ryma Abassi. Moderators: Baya Bouchaala & Baha Eddine Hammou",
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

/** One line inside a ceremony, e.g. a talk or an award. */
export type ProgramDetail = {
  time?: string;
  title: string;
  /** People (or awards) under this line: `role` is shown after the name. */
  people?: { name: string; role?: string }[];
};

export type ProgramItem = {
  time: string;
  title: string;
  location?: string;
  /** Optional link shown on the card, e.g. the exhibition floor plan. */
  link?: { href: string; label: string };
  /** "break" items (meals, breaks) are shown muted. */
  kind?: "break";
  sessions?: Session[];
  /** Running order of a ceremony. */
  details?: ProgramDetail[];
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

const HANNIBAL = "Hannibal Congress Room";
const EXHIBITION = "Exhibition Center, Hall 1 & 2";
const FLOOR_PLAN = { href: "/venue/exhibition", label: "See the floor plan" };

export const PROGRAM_DAYS: ProgramDay[] = [
  {
    id: "day-1",
    label: "Day 1",
    shortDate: "Mon 14 Dec",
    dateLabel: "Monday, 14 December 2026",
    title: "Arrival, Opening & Networking",
    items: [
      { time: "8:00 AM – 11:00 AM", title: "Congress Check-in", location: "Hotels Reception Desk" },
      { time: "9:00 AM – 1:00 PM", title: "Booths Set-up", location: EXHIBITION, link: FLOOR_PLAN },
      { time: "1:30 PM – 2:00 PM", title: "Participants Check-in", location: HANNIBAL },
      {
        time: "2:00 PM – 6:00 PM",
        title: "Opening Ceremony",
        location: HANNIBAL,
        details: [
          { time: "2:00 – 2:15 PM", title: "Official Launch of TSYP 14.0" },
          {
            time: "2:15 – 3:15 PM",
            title: "TSYP Board",
            people: [
              { name: "Hamza Rezgui", role: "TSYP Chair" },
              { name: "Firas Arfaoui", role: "IEEE INSAT SB Former Chair" },
              { name: "Sleh Ouerheni", role: "INSAT Director" },
              { name: "Afef Abdelghani", role: "IEEE INSAT SB Counselor" },
              { name: "Ahmed Aouididi", role: "IEEE Tunisia Section Vice Chair, Student Activities" },
              { name: "Khalil Masmoudi", role: "IEEE YP Tunisia Affinity Group Vice Chair" },
              { name: "Mohamed Ali Zormati", role: "IEEE Tunisia Section Vice Chair, Technical Activities" },
              { name: "Hassene Mnif", role: "IEEE Tunisia Section Chair" },
            ],
          },
          {
            time: "3:15 – 3:45 PM",
            title: "Global IEEE Ecosystem",
            people: [
              {
                name: "Dr. Khaled B. Letaief",
                role: "IEEE Communications Society: Connecting the World, Shaping the Future",
              },
              { name: "Ala Chalghaf & Chaima Bouattour", role: "IEEE IES" },
              { name: "Jinen Ben Said", role: "IEEE AESS" },
              { name: "Fairouz Stambouli & Chaima Ben Abdallah", role: "IEEE GRSS" },
              { name: "Lina Labidi", role: "IEEE KTM" },
              { name: "Molka Weslati", role: "IEEE CS Symposium" },
            ],
          },
          {
            time: "3:45 – 4:30 PM",
            title: "Meet TSYP 14 Partners",
            people: [
              { name: "Heni Mezrani, Myriam Jatlaoui & Mohamed Ali Zormati", role: "Orange Tunisie" },
              { name: "Chafik Abid", role: "IIT" },
              { name: "Helmi Jebali", role: "MAE" },
              { name: "Dr. Salim Ouertani", role: "Labo Medis" },
              { name: "KIA" },
            ],
          },
          { time: "4:30 – 4:45 PM", title: "Musical Break" },
          {
            time: "4:45 – 6:05 PM",
            title: "The Knowledge Series",
            people: [
              { name: "Panel by Orange Foundation", role: "Startup and Entrepreneurship" },
              { name: "Riadh Boukhris", role: "BlueWorld AI Labs Talk" },
              {
                name: "Iraqi Ali",
                role: "IEEE TEMS SYP : Technical Product Owner Industry & Innovation Lead",
              },
            ],
          },
        ],
      },
      {
        time: "6:00 PM – 8:00 PM",
        title: "Exhibition and Networking",
        location: EXHIBITION,
        link: FLOOR_PLAN,
      },
      { time: "8:00 PM – 9:30 PM", title: "Dinner", kind: "break" },
      { time: "10:00 PM – 12:00 AM", title: "Social Activities" },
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
      { time: "12:30 PM – 2:00 PM", title: "Lunch", kind: "break" },
      { time: "2:00 PM – 2:30 PM", title: "Networking Break", kind: "break" },
      { time: "2:30 PM – 4:00 PM", title: "Parallel sessions", sessions: SLOT_3 },
      { time: "4:00 PM – 4:30 PM", title: "Networking Break", kind: "break" },
      { time: "4:30 PM – 6:00 PM", title: "Parallel sessions", sessions: SLOT_4 },
      { time: "7:30 PM – 9:00 PM", title: "Dinner", kind: "break" },
      {
        time: "9:00 PM – 12:00 AM",
        title: "Awards Ceremony",
        location: HANNIBAL,
        details: [
          { title: "Talent Show" },
          { title: "International Awards" },
          { title: "Orange AI Hackathon Winners Announcement" },
          {
            title: "Technical Challenges Awards",
            people: [
              { name: "RAS & AESS Challenge" },
              { name: "VTS & EMBS Challenge" },
              { name: "GRSS, SPS & CIS Challenge" },
              { name: "WIE, Entrepreneurship, TEMS & SSIT Challenge" },
              { name: "YP AG, CS Chapter & CN AG Challenge" },
              { name: "IAS Challenge" },
              { name: "CAS Challenge" },
              { name: "PES & IES Challenge & Best Paper Award" },
              { name: "SIGHT, CEDA, Systems Council & Tech4Good Challenge" },
            ],
          },
          { title: "Architects of the Noosphere Winners Announcement" },
          { title: "AESS Mentorship Program Awards" },
          { title: "Best Ambassador Award" },
          { title: "TSYP Finalists Announcement" },
        ],
      },
      { time: "12:00 AM – 1:00 AM", title: "Social Activities", location: HANNIBAL },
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
      {
        time: "9:30 AM – 1:30 PM",
        title: "Closing Ceremony",
        location: HANNIBAL,
        details: [
          {
            time: "9:30 – 10:00 AM",
            title: "IEEE Tunisia Section Awards",
            people: [{ name: "Abir Abid, Ahmed Aouididi & Mohamed Ali Zormati" }],
          },
          {
            time: "10:00 – 10:20 AM",
            title: "IEEE Interventions",
            people: [
              { name: "Dr. Zied Bouida", role: "IEEE MTT-S" },
              { name: "Amira Ouerfelli", role: "IEEE HTB" },
              { name: "Amira Tmar", role: "IAS Tunisia Chapter" },
              { name: "Iraqi Ali", role: "IEEE TEMS SYP" },
            ],
          },
          {
            time: "10:20 – 10:35 AM",
            title: "A Journey with IEEE: From Professional Growth to Global Leadership",
            people: [{ name: "Zhaojun (Steven) Li", role: "President-Elect, IEEE Systems Council" }],
          },
          {
            time: "10:35 – 10:50 AM",
            title: "Challenges and Opportunities in IEEE Region 8",
            people: [{ name: "Peter Nagy", role: "IEEE Region 8 Director-Elect" }],
          },
          {
            time: "10:50 – 11:35 AM",
            title: "IEEE Tunisia Section Units Awards",
            people: [
              { name: "Best IAS Student Branch Chapter", role: "IAS Tunisia Chapter" },
              { name: "Best PES Student Branch Chapter & PES Individual Awards", role: "PES Tunisia Chapter" },
              { name: "Best IES Student Branch Chapter & Best IES Poster", role: "IES Tunisia Chapter" },
              { name: "Best CS Student Branch Chapter", role: "CS Tunisia Chapter" },
              { name: "Best CEDA Initiative of the Year", role: "CEDA Tunisia Chapter" },
              { name: "SIGHT Winners, UNESCO SIGHT Congress & SIGHT Ambassadors", role: "Amira Ouerfelli" },
              { name: "RAS Tunisia Section BUILD Challenge Winner", role: "RAS Tunisia Chapter" },
              { name: "YP Tunisia Task Force Recognition", role: "IEEE YP Tunisia Affinity Group" },
            ],
          },
          { time: "11:35 – 11:50 AM", title: "Sponsors' Closing Remarks" },
          {
            time: "11:50 AM – 1:00 PM",
            title: "Finalists Pitching & Q&A",
            people: [{ name: "Finalist Student Branches" }],
          },
          {
            time: "1:00 – 1:15 PM",
            title: "Voting",
            people: [{ name: "Student Branches Representatives" }],
          },
          {
            time: "1:15 – 1:30 PM",
            title: "Closing Words",
            people: [{ name: "TSYP Chair & IEEE Tunisia SAC" }],
          },
          {
            time: "1:30 PM",
            title: "Group Photo & Finalists Announcement",
            people: [{ name: "Everyone" }],
          },
        ],
      },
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
