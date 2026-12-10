import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./partners.module.css";
import {
  CO_ORGANIZERS,
  HOSTS,
  IEEE_PARTNERS,
  SPONSORS,
  type Organization,
} from "./data";
import SponsorPodium from "./SponsorPodium";

export const metadata: Metadata = {
  title: "Organizers & Partners | TSYP XIV",
  description:
    "The hosts, organizers, IEEE societies and partners behind the 14th IEEE Tunisian Student and Young Professional Congress.",
};

/** Staggers the CSS entrance animation. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

function ExternalIcon() {
  return (
    <svg className={styles.externalIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17 17 7M10 7h7v7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Large card for the two hosts. */
function HostCard({ org, index }: { org: Organization; index: number }) {
  return (
    <a
      href={org.website}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.hostCard}
      style={order(index)}
    >
      <span className={styles.cardLine} aria-hidden="true" />
      <span className={styles.hostLogo}>
        <Image src={org.logo} alt="" fill sizes="(max-width: 767px) 80vw, 420px" unoptimized />
      </span>
      <span className={styles.hostInfo}>
        {org.role && <span className={styles.hostRole}>{org.role}</span>}
        <span className={styles.hostName}>{org.name}</span>
        <span className={styles.visit}>
          Visit website
          <ExternalIcon />
        </span>
      </span>
    </a>
  );
}

/** Logo tile with the name (and role) underneath. */
function LogoTile({ org, index }: { org: Organization; index: number }) {
  return (
    <a
      href={org.website}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.tile}
      style={order(index)}
    >
      <ExternalIcon />
      <span className={styles.tileLogo}>
        <Image src={org.logo} alt="" fill sizes="(max-width: 767px) 40vw, 220px" unoptimized />
      </span>
      <span className={styles.tileText}>
        <span className={styles.tileName}>{org.name}</span>
        {org.role && <span className={styles.tileRole}>{org.role}</span>}
      </span>
    </a>
  );
}


function Group({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.group} aria-labelledby={id}>
      <header className={styles.groupHeader}>
        <h2 id={id} className={styles.groupTitle}>
          {title}
        </h2>
        <p className={styles.groupText}>{description}</p>
      </header>
      {children}
    </section>
  );
}

export default function PartnersPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.ambientGlow} />
        <div className={styles.gridPattern} />

        <div className={styles.heroContent}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLineLeft} />
            <span className={styles.eyebrowText}>TSYP XIV</span>
            <span className={styles.eyebrowLineRight} />
          </div>

          <h1 className={styles.title}>
            <span className={styles.solidText}>Organizers &amp; </span>
            <span className={styles.outlinedText}>Partners</span>
          </h1>

          <p className={styles.subtitle}>
            The hosts and committees who organize TSYP XIV, and the IEEE
            societies and partners who make it possible.
          </p>
        </div>
      </section>

      <div className={styles.container}>
        <Group
          id="organizers"
          title="Organizers"
          description="Hosted by IEEE INSAT Student Branch and IEEE Tunisia Section, together with the section's committees and the universities behind them."
        >
          <div className={styles.hostGrid}>
            {HOSTS.map((org, i) => (
              <HostCard key={org.name} org={org} index={i} />
            ))}
          </div>
          <div className={`${styles.tileGrid} ${styles.tileGridLarge}`}>
            {CO_ORGANIZERS.map((org, i) => (
              <LogoTile key={org.name} org={org} index={i + HOSTS.length} />
            ))}
          </div>
        </Group>

        <Group
          id="ieee-partners"
          title="IEEE Partners"
          description="The IEEE network, societies, councils and programs supporting TSYP XIV."
        >
          <div className={styles.tileGrid}>
            {IEEE_PARTNERS.map((org, i) => (
              <LogoTile key={org.name} org={org} index={i} />
            ))}
          </div>
        </Group>

        {SPONSORS.length > 0 && (
          <Group
            id="partners"
            title="Partners"
            description="The companies and institutions sponsoring and partnering with TSYP XIV."
          >
            <SponsorPodium sponsors={SPONSORS} />
          </Group>
        )}
      </div>
    </main>
  );
}
