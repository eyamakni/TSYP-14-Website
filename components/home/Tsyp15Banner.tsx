"use client";

import { motion } from "framer-motion";
import s from "./tsyp15.module.css";

/** Handing over to the next congress: shown right under the hero. */
export default function Tsyp15Banner() {
  return (
    <motion.a
      className={s.banner}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      href="https://enit.ieee.tn/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit IEEE ENIT Student Branch, hosts of TSYP 15 (opens in a new tab)"
    >
      <span className={`${s.pip} ${s.tl}`} aria-hidden>
        ♠
      </span>
      <span className={`${s.pip} ${s.br}`} aria-hidden>
        ♥
      </span>
      <p className={s.kicker}>Our work here is done.</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.logo} src="/enit-sb-logo.png" alt="IEEE ENIT Student Branch" />
      <p className={s.congrats}>
        Congratulations to <strong>IEEE ENIT SB</strong>, hosts of TSYP 15
      </p>
      <p className={s.wonder}>
        <span>
          See you at <em>The Wonderland!</em>
        </span>
      </p>
    </motion.a>
  );
}
