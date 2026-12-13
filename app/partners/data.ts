/* ------------------------------------------------------------------ */
/*  TSYP XIV – organizers & partners shown on /partners.               */
/*  Logos live in /public. Edit the lists here only.                    */
/* ------------------------------------------------------------------ */

export type Organization = {
  name: string;
  logo: string;
  website: string;
  /** Short role shown under the name, e.g. "Hosting Student Branch". */
  role?: string;
};

/** The two hosts get the large cards at the top of the page. */
export const HOSTS: Organization[] = [
  {
    name: "IEEE INSAT Student Branch",
    role: "Hosting Student Branch",
    logo: "/sb.png",
    website: "https://insat.ieee.tn/",
  },
  {
    name: "IEEE Tunisia Section",
    role: "Hosting IEEE Section",
    logo: "/ieee-tunisia-light.png",
    website: "https://ieee.tn/",
  },
];

export const CO_ORGANIZERS: Organization[] = [
  {
    name: "SAC Tunisia",
    role: "Student Activities Committee",
    logo: "/sac.png",
    website: "https://ieee.tn/activities/sac/",
  },
  {
    name: "TAC Tunisia",
    role: "Technical Activities Committee",
    logo: "/tac.png",
    website: "https://ieee.tn/activities/tac/",
  },
  {
    name: "IEEE YP Tunisia",
    role: "Young Professionals",
    logo: "/yp-tunisia.png",
    website: "https://yp.ieee.tn/",
  },
  {
    name: "INSAT",
    role: "Academic Institution",
    logo: "/insat.png",
    website: "https://insat.rnu.tn/",
  },
  {
    name: "University of Carthage",
    role: "Public University",
    logo: "/ucar.png",
    website: "https://ucar.rnu.tn/",
  },
];

/** IEEE network, societies, councils and programs supporting TSYP XIV. */
export const IEEE_PARTNERS: Organization[] = [
  { name: "IEEE", logo: "/ieee-global.webp", website: "https://www.ieee.org/" },
  { name: "IEEE Region 8", logo: "/ieee-region8.png", website: "https://ieeer8.org/" },
  { name: "IEEE Foundation", logo: "/partners/foundation.png", website: "https://www.ieeefoundation.org/" },
  {
    name: "SPAX",
    logo: "/partners/spax.webp",
    website: "https://students.ieee.org/student-opportunities/professional-awareness/spax-events/",
  },
  { name: "IEEE Electronics Packaging Society", logo: "/partners/eps.png", website: "https://eps.ieee.org/" },
  { name: "IEEE MTT-S", logo: "/partners/mtts.png", website: "https://mtt.org/" },
  { name: "IEEE AESS", logo: "/partners/aess.png", website: "https://ieee-aess.org/" },
  { name: "IEEE Smart Cities", logo: "/partners/smart-city.png", website: "https://smartcities.ieee.org/" },
  { name: "IEEE WIE", logo: "/partners/WIE.png", website: "https://wie.ieee.org/" },
  { name: "IEEE IAS", logo: "/partners/IAS.png", website: "https://ias.ieee.org/" },
  { name: "IEEE GRSS", logo: "/partners/grss.webp", website: "https://www.grss-ieee.org" },
  { name: "IEEE HTB", logo: "/partners/htb.png", website: "https://ieeeht.org" },
  { name: "IEEE IES", logo: "/partners/ies.png", website: "https://www.ieee-ies.org" },
  { name: "IEEE CAS Tunisia Chapter", logo: "/partners/cas.png", website: "https://ieee-cas.org" },
  { name: "IEEE SPS", logo: "/partners/sps.png", website: "https://signalprocessingsociety.org" },
  {
    name: "IEEE Technology and Engineering Management Society",
    logo: "/partners/tems.png",
    website: "https://www.ieee-tems.org",
  },
  { name: "IEEE YP", logo: "/partners/yp.webp", website: "https://yp.ieee.org" },
  { name: "IEEE CIS", logo: "/partners/cis.png", website: "https://cis.ieee.org" },
  { name: "IEEE CS SYP", logo: "/partners/cssyp.png", website: "https://syp.computer.org" },
  { name: "IEEE CS Symposium", logo: "/partners/sympo.png", website: "https://syp.computer.org" },
  { name: "IEEE Collabratec", logo: "/partners/collabratec.png", website: "https://ieee-collabratec.ieee.org" },
  { name: "IEEE KTM", logo: "/partners/KTM_white.png", website: "https://ieeektm.org/" },
];

/* ---------- Sponsors (partners outside IEEE) ---------- */

export type SponsorLogo = {
  /**
   * File in /public/partners/sponsors/, shown in its own colours (pick a version
   * made for dark backgrounds). Without one, `name` is shown in its place.
   */
  src?: string;
  /** What the logo is (used for screen readers and as the text fallback). */
  name: string;
  /** Resize a logo to balance it with the others: 0.75 = 75%, 1.35 = 135%. */
  scale?: number;
};

export type Sponsor = {
  /** Shown on the podium step. */
  name: string;
  /** Podium level: 1 = top (tallest steps, centre), 2 = next, 3 = outer steps. */
  level: 1 | 2 | 3;
  /** One or more logos, shown side by side above the name. */
  logos: SponsorLogo[];
  website?: string;
  /** The sponsor's description for this page (part of their package). */
  description?: string;
};

/**
 * Only confirmed sponsors, in display order (first = most prominent).
 * Never put contacts, amounts or contract details here: this file is
 * published with the website.
 */
export const SPONSORS: Sponsor[] = [
  {
    name: "IIT",
    level: 1,
    logos: [{ src: "/partners/sponsors/naulogo-white.png", name: "IIT, North American Private University" }],
    website: "https://iit.tn/",
  },
  {
    name: "Orange",
    level: 1,
    // Orange Digital Center lockup (Orange square + name), text made white for the dark page
    logos: [{ src: "/partners/sponsors/orange-digital-center.png", name: "Orange Digital Center" }],
    website: "https://www.orange.tn/",
  },
  {
    name: "Assurance MAE",
    level: 2,
    logos: [{ src: "/partners/sponsors/mae.png", name: "Assurance MAE" }],
    website: "https://www.mae.tn/",
  },
  {
    name: "KIA",
    level: 2,
    logos: [{ src: "/partners/sponsors/kia.svg", name: "KIA" }],
    website: "https://www.kia.tn/",
  },
  {
    name: "Medis",
    level: 3,
    logos: [
      { src: "/partners/sponsors/medis.png", name: "Laboratoires Medis", scale: 1.35 },
      { src: "/partners/sponsors/neapolis.png", name: "Neapolis Pharma", scale: 0.75 },
    ],
    website: "https://www.medis.com.tn/",
  },
  {
    name: "GOMYCODE",
    level: 3,
    logos: [{ src: "/partners/sponsors/gomycode.svg", name: "GOMYCODE" }],
    website: "https://gomycode.com/",
  },

  // Still in progress, add them back once confirmed:
  // { name: "EY", level: ? },
  // { name: "The Bridge", level: 3 },
];
