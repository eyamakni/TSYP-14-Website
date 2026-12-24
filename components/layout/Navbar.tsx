"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const LINKS = ["Home", "The Noosphere", "Program", "Competitions", "Partners", "Student Branches", "Venue", "Organizing Committee"];

const LINK_HREFS: Record<string, string> = {
  Home: "/",
  "The Noosphere": "/noosphere",
  Program: "/program/technical",
  Competitions: "/program/challenges",
  Partners: "/partners",
  "Student Branches": "/recap/repartition",
  Venue: "/venue/congress-venue",
  "Organizing Committee": "/about",
};

const PROGRAM_DROPDOWN = [
  { label: "Technical Program", href: "/program/technical" },
  { label: "Speakers", href: "/program/speakers" },
];

const COMPETITIONS_DROPDOWN = [
  { label: "Challenges", href: "/program/challenges" },
  { label: "Architects of the Noosphere", href: "/program/aotn" },
  { label: "Orange AI Hackathon", href: "/program/orange-ai-hackathon" },
  { label: "MindMesh", href: "/recap/mindmesh" },
];

const STUDENT_BRANCHES_DROPDOWN = [
  { label: "Hotels & Booths", href: "/recap/repartition" },
  { label: "Attendance", href: "/recap/presence" },
  { label: "Voting Results", href: "/recap/voting" },
];

const VENUE_DROPDOWN = [
  { label: "Congress Venue", href: "/venue/congress-venue" },
  { label: "Exhibition Floor Plan", href: "/venue/exhibition" },
  { label: "Visa Requirements", href: "/venue/visa-requirements" },
];

const DROPDOWNS: Record<string, { label: string; href: string }[]> = {
  Program: PROGRAM_DROPDOWN,
  Competitions: COMPETITIONS_DROPDOWN,
  "Student Branches": STUDENT_BRANCHES_DROPDOWN,
  Venue: VENUE_DROPDOWN,
};

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

function ChevronDown({ open }: { open: boolean }) {
  return (
    <motion.svg
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      width="8"
      height="8"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        marginLeft: "4px",
        display: "inline-block",
        verticalAlign: "middle",
      }}
    >
      <polyline points="6 9 12 15 18 9" />
    </motion.svg>
  );
}

export default function Navbar() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState<string | null>(
    null
  );
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState<string | null>(
    null
  );

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: "1px solid rgba(155,48,255,0.12)",
          fontFamily: "var(--font-inter), 'Inter', sans-serif",
        }}
      >
        <a
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            minHeight: "44px",
            flexShrink: 0,
            textDecoration: "none",
          }}
        >
          <Image
            src="/lg.webp"
            alt="IEEE TSYP14"
            width={108}
            height={34}
            style={{ objectFit: "contain" }}
            priority
          />
        </a>

        <div
          className="nav-links"
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            alignItems: "center",
            gap: "2px",
            padding: "4px",
            background: "rgba(255,255,255,0.025)",
            borderRadius: "12px",
            border: "1px solid rgba(155,48,255,0.1)",
          }}
        >
          {LINKS.map((link) => {
            const dropdownItems = DROPDOWNS[link];
            const hasDropdown = Boolean(dropdownItems);
            const dropdownOpen = desktopDropdownOpen === link;

            return (
              <div
                key={link}
                style={{ position: "relative" }}
                onMouseEnter={() => {
                  setHovered(link);
                  if (hasDropdown) setDesktopDropdownOpen(link);
                }}
                onMouseLeave={() => {
                  setHovered(null);
                  if (hasDropdown) setDesktopDropdownOpen(null);
                }}
              >
                {hovered === link && (
                  <motion.div
                    layoutId="nav-pill"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(135deg, rgba(155,48,255,0.22) 0%, rgba(124,58,237,0.14) 100%)",
                      borderRadius: "8px",
                      border: "1px solid rgba(155,48,255,0.38)",
                      boxShadow:
                        "0 0 16px rgba(155,48,255,0.14), inset 0 1px 0 rgba(255,255,255,0.06)",
                    }}
                    initial={false}
                    transition={{ duration: 0.2, ease: EASE }}
                  />
                )}

                <a
                  href={hasDropdown ? LINK_HREFS[link] : LINK_HREFS[link] || "#"}
                  onClick={
                    hasDropdown
                      ? (event) => {
                          event.preventDefault();
                        }
                      : undefined
                  }
                  style={{
                    position: "relative",
                    zIndex: 1,
                    display: "flex",
                    alignItems: "center",
                    padding: "7px 12px",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "0.07em",
                    textTransform: "uppercase",
                    color:
                      hovered === link
                        ? "#ffffff"
                        : "rgba(255,255,255,0.48)",
                    textDecoration: "none",
                    transition: "color 0.18s ease",
                    whiteSpace: "nowrap",
                    cursor: hasDropdown ? "default" : "pointer",
                  }}
                >
                  {link}
                  {hasDropdown && <ChevronDown open={dropdownOpen} />}
                </a>

                {hasDropdown && dropdownItems && (
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.2, ease: EASE }}
                        style={{
                          position: "absolute",
                          top: "calc(100% + 8px)",
                          left: "50%",
                          transform: "translateX(-50%)",
                          minWidth: "200px",
                          padding: "6px",
                          borderRadius: "12px",
                          background: "rgba(10,5,18,0.92)",
                          backdropFilter: "blur(20px)",
                          WebkitBackdropFilter: "blur(20px)",
                          border: "1px solid rgba(155,48,255,0.15)",
                          boxShadow:
                            "0 12px 40px rgba(0,0,0,0.5), 0 0 1px rgba(155,48,255,0.2)",
                        }}
                      >
                        {dropdownItems.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            style={{
                              display: "block",
                              padding: "10px 14px",
                              borderRadius: "8px",
                              fontSize: "11px",
                              fontWeight: 500,
                              letterSpacing: "0.02em",
                              color: "rgba(255,255,255,0.6)",
                              textDecoration: "none",
                              transition: "all 0.15s ease",
                              whiteSpace: "nowrap",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background =
                                "rgba(155,48,255,0.1)";
                              e.currentTarget.style.color = "#ffffff";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "transparent";
                              e.currentTarget.style.color =
                                "rgba(255,255,255,0.6)";
                            }}
                          >
                            {item.label}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </div>

        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "10px",
            flexDirection: "column",
            gap: "5px",
            alignItems: "center",
            justifyContent: "center",
            minWidth: "44px",
            minHeight: "44px",
          }}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={
                menuOpen
                  ? i === 0
                    ? { rotate: 45, y: 10 }
                    : i === 1
                      ? { opacity: 0 }
                      : { rotate: -45, y: -10 }
                  : { rotate: 0, y: 0, opacity: 1 }
              }
              transition={{ duration: 0.25, ease: EASE }}
              style={{
                display: "block",
                width: "22px",
                height: "1.5px",
                background: "rgba(255,255,255,0.85)",
                borderRadius: "2px",
              }}
            />
          ))}
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="nav-mobile-menu open"
            onClick={() => setMenuOpen(false)}
          >
            {LINKS.map((link, index) => {
              const dropdownItems = DROPDOWNS[link];
              const hasDropdown = Boolean(dropdownItems);
              const dropdownOpen = mobileDropdownOpen === link;

              if (hasDropdown && dropdownItems) {
                return (
                  <div
                    key={link}
                    onClick={(e) => e.stopPropagation()}
                    style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
                  >
                    <motion.button
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: index * 0.06,
                        duration: 0.35,
                        ease: EASE,
                      }}
                      onClick={() =>
                        setMobileDropdownOpen((current) =>
                          current === link ? null : link
                        )
                      }
                      style={{
                        fontSize: "20px",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,0.85)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontFamily: "var(--font-inter), 'Inter', sans-serif",
                        minHeight: "44px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: 0,
                      }}
                    >
                      {link}
                      <ChevronDown open={dropdownOpen} />
                    </motion.button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: EASE }}
                          style={{ overflow: "hidden", textAlign: "center" }}
                        >
                          {dropdownItems.map((item, subIndex) => (
                            <motion.a
                              key={item.label}
                              href={item.href}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                delay: subIndex * 0.05,
                                duration: 0.25,
                              }}
                              onClick={() => {
                                setMenuOpen(false);
                                setMobileDropdownOpen(null);
                              }}
                              style={{
                                display: "block",
                                padding: "12px 0",
                                fontSize: "15px",
                                fontWeight: 500,
                                letterSpacing: "0.05em",
                                textTransform: "uppercase",
                                color: "#c39bff",
                                textDecoration: "none",
                                fontFamily:
                                  "var(--font-inter), 'Inter', sans-serif",
                              }}
                            >
                              {item.label}
                            </motion.a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <motion.a
                  key={link}
                  href={LINK_HREFS[link] || "#"}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.06,
                    duration: 0.35,
                    ease: EASE,
                  }}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontSize: "20px",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.85)",
                    textDecoration: "none",
                    fontFamily: "var(--font-inter), 'Inter', sans-serif",
                    minHeight: "44px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {link}
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
