"use client";

import { useEffect, useRef } from "react";
import { createScene, label, type Focus } from "./scene";
import s from "./mindmesh.module.css";

export type { Focus };

export default function Mesh({ focus }: { focus: Focus }) {
  const box = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof createScene> | null>(null);
  const failed = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    try {
      scene.current = createScene(box.current!, document.getElementById("mesh-results"), document.getElementById("mesh-hud"), (text, x, y) => {
        const t = tip.current;
        if (!t) return;
        t.style.opacity = text ? "1" : "0";
        if (!text) return;
        t.textContent = text;
        t.style.transform = `translate(${x + 14}px, ${y + 14}px)`;
      });
    } catch (e) {
      console.error(e);
      if (failed.current) failed.current.hidden = false;
    }
    return () => {
      scene.current?.destroy();
      scene.current = null;
    };
  }, []);

  useEffect(() => scene.current?.show(focus), [focus]);

  return (
    <div ref={box} className={s.sky} role="img" aria-label={label}>
      <div ref={tip} className={s.starLabel} aria-hidden />
      <p ref={failed} className={s.failed} hidden>The 3D mesh needs WebGL, which this browser has turned off.</p>
    </div>
  );
}
