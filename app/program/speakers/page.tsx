"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./speakers.module.css";
import { PHOTO_CROPS } from "./photoCrops";

/*
 * Face-centred framing from scripts/speaker-crops.py: every face gets the
 * same size and position in the square frame. Photos without an entry keep the
 * default cover framing.
 */
function SpeakerPhoto({ photo, alt }: { photo: string; alt: string }) {
  const crop = PHOTO_CROPS[photo];

  if (!crop) {
    return (
      <Image
        src={photo}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 360px"
        className={styles.speakerPhoto}
        unoptimized
      />
    );
  }

  return (
    <Image
      src={photo}
      alt={alt}
      // Nominal size only: the real box comes from the crop below
      width={1200}
      height={900}
      sizes="(max-width: 768px) 100vw, 360px"
      className={styles.speakerPhoto}
      style={{
        position: "absolute",
        left: `${crop.left}%`,
        top: `${crop.top}%`,
        width: `${crop.width}%`,
        height: `${crop.height}%`,
        maxWidth: "none",
      }}
      unoptimized
    />
  );
}

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

type Speaker = {
  name: string;
  country: string;
  position: string;
  photo: string;
  website?: string;
};

const SPEAKERS: Speaker[] = [
  {
    name: "Dr. Khaled B.Ltaief",
    country: "Hong Kong",
    position: "2019 President, IEEE Communications Society",
    photo: "/speakers/khaled-ltaief.jpg",
    website: "",
  },
  {
    name: "Prof. Winnie YE",
    country: "Canada",
    position:
      "Chair, IEEE Women in Engineering (WIE) Board of Governors, IEEE Photonics Society (PHO)",
    photo: "/speakers/winnie-ey.jpeg",
    website: "",
  },
  {
    name: "Prof. Rim Cherif",
    country: "Canada",
    position: "IEEE Ottawa Section Vice-Chair",
    photo: "/speakers/Photo Rim Cherif Fehri - Rim Cherif Fehri.jpg",
    website: "",
  },
  {
    name: "Ilias Papachristos",
    country: "Greece",
    position:
      "AWS Community Manager, Bridging Global Innovation & Local Ecosystems",
    photo: "/speakers/ilias.jpg",
    website: "",
  },
  {
    name: "Arnaud Jean",
    country: "France",
    position: "Senior Developer Advocate at AWS",
    photo: "/speakers/arnaud.webp",
    website: "",
  },
  {
    name: "Peter Nagy",
    country: "Hungary",
    position: "IEEE Region 8 Director-Elect (2027-2028)",
    photo: "/speakers/peter.webp",
    website: "",
  },
  {
    name: "Zhaojun Steven Li",
    country: "USA",
    position: "President-Elect of IEEE Systems Council",
    photo: "/speakers/steven.jpg",
    website: "",
  },
  {
    name: "Riadh Boukhris ",
    country: "UAE",
    position:
      "Entrepreneur, Researcher, and Originator of Computational Service Science (CSS). He is the Founder & Director of Research at BlueWorld AI Labs and focuses on the computational foundations of service relationships and intelligent service systems.",
    photo: "/speakers/riadh.jpg",
    website: "",
  },
  {
    name: "Prof. Mohamed Saaed Darweesh",
    country: "Egypt",
    position:
      "IEEE Region 8 Young Professionals Chair, IEEE MGA Young Professionals Committee Member 2025–2026, and IEEE HTB Programs Committee Member",
    photo: "/speakers/mohamed-darweesh.jpeg",
    website: "",
  },
  {
    name: "Dr. Zied Bouida",
    country: "Kuwait",
    position:
      "Assistant Professor at Kuwait College of Science and Technology (KCST)",
    photo: "/speakers/zied-bouida.jpg",
    website: "",
  },
  {
    name: "Iraqi Ali",
    country: "Egypt",
    position:
      "Technical Product Owner Industry & Innovation Lead at IEEE TEMS SYP",
    photo: "/speakers/iraqi.jpeg",
    website: "",
  },
  {
    name: "Fairouz Stambouli",
    country: "Germany",
    position: "IEEE GRSS Treasurer",
    photo: "/speakers/IMG-20260330-WA0024 - Fairouz Stambouli.jpg",
    website: "",
  },
  {
    name: "Prof. Ryma Abassi",
    country: "Tunisia",
    position:
      "Director of the Higher Institute of Technological Studies in Communications of Tunis (ISET'Com)",
    photo: "/speakers/ryma-headshot - Ryma Abassi.jpeg",
    website: "",
  },
  {
    name: "Mehdi Zayet",
    country: "Tunisia",
    position: "Robotics Engineer",
    photo: "/speakers/Mehdi.webp",
    website: "",
  },
  {
    name: "Dr. Amal Jlassi",
    country: "Tunisia",
    position:
      "IEEE Women in Engineering (WIE) Tunisia Young Professional Representative and IEEE WIE Region 8 Chapter Liaison Officer",
    photo: "/speakers/amal.jpeg",
    website: "",
  },
  {
    name: "Ala Chalghaf",
    country: "Tunisia",
    position:
      "IES SAC Chair | IES SYP Congress Steering Committee Chair | Region 8 Subcommittee Chair on Student Units Coordination | Region 8 SAC Member",
    photo: "/speakers/ala.jpg",
    website: "",
  },
  {
    name: "Prof. Maha Charfeddine",
    country: "Tunisia",
    position: "IEEE SPS Tunisia Chapter Chair",
    photo: "/speakers/Maha PRO - Maha Charfeddine.jpg",
    website: "",
  },
  {
    name: "Prof. Boudour Ammar",
    country: "Tunisia",
    position: "Senior member and Chair of IEEE CIS Tunisia Chapter",
    photo: "/speakers/PHOTO Boudour 2026 - Boudour AMMAR.jpeg",
    website: "",
  },
    {
    name: "Dr. Hela Lajmi",
    country: "Tunisia",
    position: "R8 MD Committee member, Secretary of IEEE ITSS Tunisia Chapter, the Counselor of ISIMG SB and the IEEE WIE Student Branch Affinity Group Advisor",
    photo: "/speakers/images - Hela Lajmi.jpeg",
    website: "",
  },
  {
    name: "Amira Ouerfelli",
    country: "Tunisia",
    position:
      "IEEE SIGHT Global chair | IEEE HTB Member | Embedded systems Engineer",
    photo: "/speakers/amira.webp",
    website: "",
  },
  {
    name: "Wajih Ltaief",
    country: "Tunisia",
    position:
      "IEEE Tunisia Section Cybersecurity Local Group Chair, IEEE Tunisia Section AI Local Group Chair, New Ways Holding Executive Manager",
    photo: "/speakers/wajih.jpg",
    website: "",
  },
  {
    name: "Khaled Mhamdi",
    country: "Tunisia",
    position: "Senior Process/Utilities Engineer and ENERWISE Developer",
    photo: "/speakers/khaled.webp",
    website: "http://www.khaledmhamdi.com/",
  },
  {
    name: "Imen Selmi",
    country: "Tunisia",
    position:
      "AI & MLOps Engineer and PhD researcher specializing in Generative AI, LLMs, RAG, and AI security.",
    photo: "/speakers/imen.jpg",
    website: "",
  },
  {
    name: "Raef Ben Jeddou",
    country: "Tunisia",
    position:
      "CEO & Cofounder of TrinovaQ Former Chair of IEEE ENISo Student Branch (2020/2021)",
    photo: "/speakers/raef.jpg",
    website: "",
  },
  {
    name: "Hafedh Hichri",
    country: "Tunisia",
    position: "Software Engineer at Feyn, Qdrant Star, HuggingFace fellow",
    photo: "/speakers/hafedh.jpg",
    website: "",
  },
  {
    name: "Prof. Yousri Kessentini",
    country: "Tunisia",
    position: "Associate professor and Head of the DeepVision research team.",
    photo: "/speakers/yousri.jpg",
    website: "",
  },
  {
    name: "Amine Gasmi",
    country: "Tunisia",
    position:
      "IEEE Young Professionals MTT-S Region 8 Representative IEEE Communications Society (ComSoc) Subcommittee Member",
    photo: "/speakers/amine.webp",
    website: "",
  },
  {
    name: "Hela Bouallegue",
    country: "Tunisia",
    position:
      "Vice Chairwoman of IEEE Entrepreneurship Tunisia LG COO & Cofounder of TrinovaQ",
    photo: "/speakers/hela.jpg",
    website: "",
  },
  {
    name: "Montassar Hamza",
    country: "Tunisia",
    position:
      "IoT & Embedded Systems Engineer specialized in Autonomous Mobile Robotics.",
    photo: "/speakers/montassar.webp",
    website: "",
  },
  {
    name: "Ghalia Ben Jemia",
    country: "Tunisia",
    position: "Senior Business Analyst",
    photo: "/speakers/ghalia.jpg",
    website: "",
  },
  {
    name: "Helmi jebali",
    country: "Tunisia",
    position:
      "Head of Innovation, Research and Foresight Department at MAE Assurances",
    photo: "/speakers/IMG-20261118-WA0004 - Helmi Jebali.jpg",
    website: "",
  },
  {
    name: "Dr. Salim Ouertani",
    country: "Tunisia",
    position: "Business Innovation Manager at Labo Médis",
    photo: "/speakers/salim.jpeg",
    website: "",
  },
  {
    name: "Maissa Daas",
    country: "Tunisia",
    position:
      "Software Development & Artificial Intelligence Instructor at GOMYCODE",
    photo: "/speakers/Maissa_daas - maîssa daas.webp",
    website: "",
  },
  {
    name: "Ferdaws Ksiksi",
    country: "Tunisia",
    position: "Software Engineer, AWS Certified, Cloud & DevOps Enthusiast",
    photo: "/speakers/frdws.jpg",
    website: "",
  },
  {
    name: "Houria El Ghoul",
    country: "Tunisia",
    position:
      "Computer Science Instructor at ISET Kélibia, Digital Marketing Expert, and former Web Developer with 5 years of experience specializing in SEO and SEA.",
    photo: "/speakers/houria.jpeg",
    website: "",
  },
  {
    name: "Khouloud Ghabi",
    country: "Tunisia",
    position:
      "AWS Women's User Group Tunisia Leader, Software Engineering, PhD researcher in Medical AI, Lecturer in ISETKL",
    photo: "/speakers/khouloud.webp",
    website: "",
  },
  {
    name: "Mahdi Ben Fredj",
    country: "Tunisia",
    position:
      "Cybersecurity Engineering student with expertise in Cloud Computing, DevOps, and Cybersecurity.",
    photo: "/speakers/mahdi.jpeg",
    website: "",
  },
  {
    name: "Mohamed Dridi",
    country: "Tunisia",
    position:
      "Systems Administrator and Google Developer Group (GDG) Organizer",
    photo: "/speakers/mohamedd.jpeg",
    website: "",
  },
  {
    name: "Rakia Ben Sassi",
    country: "Tunisia",
    position:
      "Senior Full-Stack Software Engineer, a Google Developer Expert, Tech and AI Instructor.",
    photo: "/speakers/rakia.jpeg",
    website: "",
  },
  {
    name: "Rim Taallah",
    country: "Tunisia",
    position: "Professor at IT Business School, PhD Student at ENSI",
    photo: "/speakers/rim.jpeg",
    website: "",
  },
  {
    name: "Sameh Horri",
    country: "Tunisia",
    position:
      "Lecturer at the Higher Institute of Technological Studies of Kelibia (ISETKL), Master's Degree in Networks and New Technologies for the Internet of Things",
    photo: "/speakers/sameh.jpeg",
    website: "",
  },
  {
    name: "Abderrahmen Brinis",
    country: "Tunisia",
    position: "Software Architect, Founder/CEO of BRIMIND",
    photo: "/speakers/abr.jpeg",
    website: "",
  },
  {
    name: "Sahar Youssef",
    country: "Tunisia",
    position: "AI Engineer, AI Consultant",
    photo: "/speakers/AIV05090 - Sahar Youssef.jpg",
    website: "",
  },
  {
    name: "Seif El Hajjem",
    country: "Tunisia",
    position:
      "IEEE YP Industry & Career Subcommittee Chair, Project Manager at WYNSYS",
    photo: "/speakers/shooting - Seif Elhajjem.jpg",
    website: "",
  },
  {
    name: "Tawfik Sallemi",
    country: "Tunisia",
    position:
      "Implementation Consultant at ADP, Student Publicity Coordinator - IEEE R8 SAC, Educational Activities Coordinator - IEEE Tunisia Section",
    photo: "/speakers/Copy of Tawfik Sallemi - Tawfik Sallemi.webp",
    website: "",
  },
  {
    name: "Ahmed Rekik",
    country: "Tunisia",
    position:
      "Automotive Software Systems Engineer, Communication Officer in the Activities Facilitation Task Force within the TAC - IEEE Tunisia Section",
    photo: "/speakers/2024_12_20_13_08_IMG_4710 (2) - Ahmed Rekik.jpg",
    website: "",
  },
  {
    name: "Khalil Masmoudi",
    country: "Tunisia",
    position:
      "AI Engineer & co-lead, Olivesoft, Vice Chair - IEEE YP Tunisia AG, Projects Coordinator - IEEE Tunisia Section SAC",
    photo: "/speakers/Khalil_masmoudi_Photo_id - Khalil Masmoudi.jpg",
    website: "",
  },
  {
    name: "Mohamed Mahdi Bradai",
    country: "Tunisia",
    position: "CS SYP SYMPOSIUM Lead - TSYP 13 Chair",
    photo: "/speakers/Mahdi Bradai.jpeg",
    website: "",
  },
  {
    name: "Mohamed Aziz Chouaibi",
    country: "Tunisia",
    position: "Edge AI Engineer",
    photo: "/speakers/Shuaybi.jpeg",
    website: "",
  },
  {
    name: "Faten Ayari",
    country: "Tunisia",
    position: "Head of Talent Management, Orange Tunisie",
    photo: "/speakers/AYARI Faten.jpg",
    website: "",
  },
  {
    name: "Ahlem Amdouni",
    country: "Tunisia",
    position: "HR Development Specialist, Orange Tunisie",
    photo: "/speakers/AMDOUNI Ahlem.jpg",
    website: "",
  },
  {
    name: "Abdelaziz Mediouni",
    country: "Tunisia",
    position: "Training Center Manager, Orange Tunisie",
    photo: "/speakers/MADIOUNI Abdelaziz.jpg",
    website: "",
  },
  {
    name: "Habib Cherif",
    country: "Tunisia",
    position: "RAN Evolution and Extension Project Manager, Orange Tunisie",
    photo: "/speakers/CHERIF Habib.jpg",
    website: "",
  },
  {
    name: "Rayen Dammak",
    country: "Tunisia",
    position: "RAN Evolution and Extension Engineer, Orange Tunisie",
    photo: "/speakers/DAMMAK Rayen.jpg",
    website: "",
  },
  {
    name: "Marouen Khadhar",
    country: "Tunisia",
    position: "Head of Gaming Division, Orange Digital Center",
    photo: "/speakers/KHADHAR Marouen.jpg",
    website: "",
  },
  {
    name: "Mohamed Salah Naija",
    country: "Tunisia",
    position: "Full Stack Engineer, Orange Digital Center",
    photo: "/speakers/NAIJA Mohamed Salah.jpg",
    website: "",
  },
  {
    name: "Heni Mezrani",
    country: "Tunisia",
    position: "ODC Manager, Orange Tunisie",
    photo: "/speakers/heni.jpg",
    website: "",
  },
  {
    name: "Mohamed Ali Zormati",
    country: "Tunisia",
    position: "Technical Activities Committee Chair - IEEE Tunisia Section",
    photo: "/speakers/mohamed-ali-zormati.jpg",
    website: "",
  },
  {
    name: "Chaima Ben Amor",
    country: "Tunisia",
    position: "Chapters Coordinator - IEEE Tunisia Section TAC",
    photo: "/speakers/chaima-ben-amor.jpg",
    website: "",
  },
  {
    name: "Feten Ben Rejeb",
    country: "Tunisia",
    position: "IEEE/ODC Clubs Engagement and Support Coordinator - IEEE Tunisia Section",
    photo: "/speakers/feten-ben-rejeb.jpg",
    website: "",
  },
  {
    name: "Mohamed Habib Allah Bibani",
    country: "Tunisia",
    position: "New Initiatives Coordinator - IEEE Tunisia Section TAC",
    photo: "/speakers/mohamed-habib-allah-bibani.jpg",
    website: "",
  },
  {
    name: "Oumayma Charrad",
    country: "Tunisia",
    position: "Distinguished Lecturers Coordinator - IEEE Tunisia Section TAC",
    photo: "/speakers/oumayma-charrad.jpg",
    website: "",
  },
  {
    name: "Rafed Jabri",
    country: "Tunisia",
    position: "TAC Taskforce for Activities Facilitation Chair - IEEE Tunisia Section",
    photo: "/speakers/rafed-jabri.jpg",
    website: "",
  },
  {
    name: "Baya Bouchaala",
    country: "Tunisia",
    position: "IEEE WIE Tunisia AG Chair / IEEE Region 8 CRSP Member / IEEE WIE Star global chair",
    photo: "/speakers/IMG_2922 - baya bouchaala.jpeg",
    website: "",
  },
  {
    name: "Baha Eddine Hammou",
    country: "Tunisia",
    position: "Electrical Engineer in Embedded Systems",
    photo: "/speakers/1000066167 (1) - baha eddin.jpg",
    website: "",
  },
  {
    name: "Lina Labidi",
    country: "Tunisia",
    position: "IEEE Keyboard Typing Marathon Marketing Lead",
    photo: "/speakers/lina.jpeg",
    website: "",
  },
  {
    name: "Oumayma Masmoudi",
    country: "Tunisia",
    position:
      "Technical Implementation Consultant at ADP Tunisia | Chapter Operations Coordinator, IEEE IES Tunisia Section Chapter",
    photo: "/speakers/oumayma-masmoudi.jpg",
    website: "",
  },
  {
    name: "Chaima Bouattour",
    country: "Tunisia",
    position:
      "IES Hubs & Nodes North & South Africa Lead | IEEE IES Tunisia Chapter Student Representative",
    photo: "/speakers/chaima-bouattour.jpg",
    website: "",
  },
  {
    name: "Yessmin Sallemi",
    country: "Tunisia",
    position: "Feature Domain Modeling Engineer | IEEE IES Tunisia Section Graphic Designer",
    photo: "/speakers/yessmin-sallemi.jpg",
    website: "",
  },
  {
    name: "Ayoub Mellouli",
    country: "Tunisia",
    position: "Software Development Engineer in Test (SDET) at ServicePower",
    photo: "/speakers/ayoub-mellouli.jpg",
    website: "",
  },
  {
    name: "Dr. Ibtissem Malouche",
    country: "Tunisia",
    position: "Engineering Director | Former Engineering Director at STMicroelectronics",
    photo: "/speakers/ibtissem-malouche.jpg",
    website: "",
  },
];

const SPEAKERS_COUNT = SPEAKERS.length;
const COUNTRIES_COUNT = new Set(
  SPEAKERS.map((speaker) => speaker.country.trim().toLowerCase()),
).size;

const formatCount = (value: number) => String(value).padStart(2, "0");

const COUNTRY_CODES: Record<string, string> = {
  canada: "ca",
  egypt: "eg",
  france: "fr",
  germany: "de",
  greece: "gr",
  "hong kong": "hk",
  hungary: "hu",
  kuwait: "kw",
  tunisia: "tn",
  uae: "ae",
  usa: "us",
};

function CountryFlag({ country }: { country: string }) {
  const code = COUNTRY_CODES[country.trim().toLowerCase()];
  if (!code) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={styles.flag}
      src={`/flags/${code}.png`}
      alt=""
      aria-hidden="true"
      width={18}
      height={12}
    />
  );
}

function RoleIcon() {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 14c3.31 0 6-2.69 6-6S15.31 2 12 2 6 4.69 6 8s2.69 6 6 6Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M20 22a8 8 0 0 0-16 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WebsiteIcon() {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 13a5 5 0 0 0 7.07.07l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 11a5 5 0 0 0-7.07-.07l-2 2A5 5 0 0 0 7 20l1.15-1.15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 3h7v7" />
      <path d="M10 14L21 3" />
      <path d="M21 14v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h6" />
    </svg>
  );
}

function SpeakerCard({
  speaker,
  index,
  inView,
}: {
  speaker: Speaker;
  index: number;
  inView: boolean;
}) {
  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        ease: EASE,
        delay: 0.16 + Math.min(index, 8) * 0.08,
      }}
      whileHover={{ y: -8, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className={styles.cardTopLine} />
      <div className={styles.cardGlow} />

      <div className={styles.photoFrame}>
        <SpeakerPhoto photo={speaker.photo} alt={`${speaker.name} photo`} />

        <div className={styles.photoOverlay} />
      </div>

      <div className={styles.cardBody}>
        <h2 className={styles.speakerName}>{speaker.name}</h2>

        {/* Country + Website */}
        <div className={styles.metaRow}>
          <div className={styles.countryBadge}>
            <CountryFlag country={speaker.country} />
            <span>{speaker.country}</span>
          </div>

          {speaker.website && (
            <a
              href={speaker.website}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.websiteLink}
              aria-label={`Visit ${speaker.name}'s website`}
            >
              <WebsiteIcon />
              <span>Website</span>
              <ExternalLinkIcon />
            </a>
          )}
        </div>

        <div className={styles.positionBlock}>
          <div className={styles.positionLabel}>
            <RoleIcon />
            <span>Position</span>
          </div>

          <p className={styles.positionText}>{speaker.position}</p>
        </div>
      </div>
    </motion.article>
  );
}

export default function SpeakersPage() {
  const sectionRef = useRef<HTMLElement>(null);

  const inView = useInView(sectionRef, {
    once: true,
    margin: "-80px",
  });

  return (
    <main className={styles.page}>
      <section ref={sectionRef} className={styles.section}>
        <div className={styles.ambientGlowOne} />
        <div className={styles.ambientGlowTwo} />
        <div className={styles.gridPattern} />
        <div className={styles.watermark}>IEEE</div>

        <div className={styles.container}>
          <motion.div
            className={styles.header}
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              ease: EASE,
            }}
          >
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLineLeft} />
              <span className={styles.eyebrowText}>TSYP XIV</span>
              <span className={styles.eyebrowLineRight} />
            </div>

            <h1 className={styles.title}>
              <span className={styles.solidText}>Our </span>
              <span className={styles.outlinedText}>Speakers</span>
            </h1>

            <p className={styles.subtitle}>
              Meet the distinguished IEEE speakers and guests contributing to
              the TSYP XIV program through expertise, leadership, and global
              experience.
            </p>
          </motion.div>

          <motion.div
            className={styles.statsBar}
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.7,
              ease: EASE,
              delay: 0.18,
            }}
          >
            <div className={styles.statItem}>
              <span className={styles.statValue}>
                {formatCount(SPEAKERS_COUNT)}
              </span>
              <span className={styles.statLabel}>Speakers</span>
            </div>

            <div className={styles.statDivider} />

            <div className={styles.statItem}>
              <span className={styles.statValue}>
                {formatCount(COUNTRIES_COUNT)}
              </span>
              <span className={styles.statLabel}>Countries</span>
            </div>

            <div className={styles.statDivider} />

            <div className={styles.statItem}>
              <span className={styles.statValue}>IEEE</span>
              <span className={styles.statLabel}>Global Network</span>
            </div>
          </motion.div>

          <div className={styles.cardsGrid}>
            {SPEAKERS.map((speaker, index) => (
              <SpeakerCard
                key={speaker.name}
                speaker={speaker}
                index={index}
                inView={inView}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
