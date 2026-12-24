"use client";

import { motion } from "framer-motion";
import SuitMesh from "./SuitMesh";
import s from "./tsyp15.module.css";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const line = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

/** Handing over to the next congress: our mesh turns into their Wonderland. */
export default function Tsyp15Banner() {
  return (
    <motion.a
      className={s.banner}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ staggerChildren: 0.14 }}
      href="https://enit.ieee.tn/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Congratulations to IEEE ENIT Student Branch, hosts of TSYP 15. See you at The Wonderland! Visit their website (opens in a new tab)"
    >
      <motion.p className={s.kicker} variants={line}>
        Our work here is done.
      </motion.p>
      <SuitMesh className={s.mesh} />
      <motion.img
        className={s.logo}
        src="/enit-sb-logo.png"
        alt="IEEE ENIT Student Branch"
        variants={line}
      />
      <motion.p className={s.congrats} variants={line}>
        Congratulations to <strong>IEEE ENIT SB</strong>, hosts of TSYP 15
      </motion.p>
      <motion.p className={s.wonder} variants={line}>
        See you at <em>The Wonderland!</em>
      </motion.p>
    </motion.a>
  );
}
