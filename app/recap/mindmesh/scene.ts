/** The MindMesh app's noosphere, rebuilt on plain three.js with the app's own shaders and glow. */
import * as THREE from "three";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, VignetteEffect } from "postprocessing";
import mesh from "./mesh.json";
import * as glsl from "./shaders";

/** What to light up: one person, every link of a branch, or the links between two branches. */
export type Focus =
  | { kind: "person"; star: number; label: string }
  | { kind: "branch"; sb: string }
  | { kind: "pair"; a: string; b: string }
  | null;

const { branches, branchPos, systems, pos, sb, edges } = mesh;
const STARS = sb.length;
const R = 200; // globe radius in the app
const SHELL = 1.12;
const ARC_LIFT = 0.12;
const LINE_SECONDS = 1.7;
const HAMMAMET = { lat: 36.4, lon: 10.6 };

const VIOLET = new THREE.Color("#9b30ff");
const MAGENTA = new THREE.Color("#c026d3");
const LILAC = new THREE.Color("#d2beff");
const WHITE = new THREE.Color("#ffffff");
const CORE = new THREE.Color("#f6ecff");
const GREY = new THREE.Color("#5f5c6b");
const TINTS = ["#9b30ff", "#c026d3", "#6a3cff", "#b44cff", "#8f2bd9"].map((c) => new THREE.Color(c));

export const label = `The MindMesh: ${STARS} participants and the connections between their student branches`;

const degree = new Array<number>(STARS).fill(0);
edges.forEach((i) => degree[i]++);

const star = (i: number) => new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
const spots = (list: number[]) => list.flatMap((i) => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]]);
const branchAt = branchPos.map((p) => new THREE.Vector3(p[0], p[1], p[2]).setLength(R * SHELL));
const clamp = THREE.MathUtils.clamp;

function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const gaussian = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

const additive = (vertexShader: string, fragmentShader: string, uniforms: Record<string, { value: unknown }>) =>
  new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });

type Attributes = Record<string, [ArrayLike<number>, number]>;

function geometry(attributes: Attributes) {
  const g = new THREE.BufferGeometry();
  for (const [name, [data, size]] of Object.entries(attributes)) g.setAttribute(name, new THREE.BufferAttribute(new Float32Array(data), size));
  return g;
}

const always = <T extends THREE.Object3D>(o: T) => {
  o.frustumCulled = false;
  return o;
};

/** A strip along t = 0..1, drawn once per instance. */
function ribbon(steps: number, count: number, instanced: Attributes) {
  const aT: number[] = [];
  const aSide: number[] = [];
  const index: number[] = [];
  for (let k = 0; k <= steps; k++) {
    aT.push(k / steps, k / steps);
    aSide.push(-1, 1);
    if (k < steps) index.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 1, k * 2 + 3, k * 2 + 2);
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setIndex(index);
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(aT.length * 3), 3));
  g.setAttribute("aT", new THREE.BufferAttribute(new Float32Array(aT), 1));
  g.setAttribute("aSide", new THREE.BufferAttribute(new Float32Array(aSide), 1));
  for (const [name, [data, size]] of Object.entries(instanced))
    g.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(data), size));
  g.instanceCount = count;
  return g;
}

/** Every connection as an arc around the globe, like the app's links between people. */
function linkLines() {
  const points: number[] = [];
  const p = new THREE.Vector3();
  for (let e = 0; e < edges.length; e += 2) {
    const a = star(edges[e]);
    const b = star(edges[e + 1]);
    const ra = a.length();
    const rb = b.length();
    a.normalize();
    b.normalize();
    const c = clamp(a.dot(b), -1, 1);
    const w = Math.acos(c);
    const perp = b.addScaledVector(a, -c);
    if (perp.lengthSq() < 1e-8) perp.set(-a.y, a.x, 0);
    perp.normalize();
    const n = Math.max(2, Math.ceil(w * 12));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      p.copy(a)
        .multiplyScalar(Math.cos(t * w))
        .addScaledVector(perp, Math.sin(t * w))
        .multiplyScalar(ra + (rb - ra) * t + ARC_LIFT * R * w * Math.sin(Math.PI * t));
      points.push(p.x, p.y, p.z);
      if (i > 0 && i < n) points.push(p.x, p.y, p.z);
    }
  }
  return geometry({ position: [points, 3] });
}

/** Links between branches: how many, and what share of all possible pairs. */
const branchLinks = (() => {
  const members = new Array<number>(branches.length).fill(0);
  sb.forEach((b) => members[b]++);
  const count = new Map<number, number>();
  for (let e = 0; e < edges.length; e += 2) {
    const a = sb[edges[e]];
    const b = sb[edges[e + 1]];
    if (a === b) continue;
    const key = Math.min(a, b) * 1000 + Math.max(a, b);
    count.set(key, (count.get(key) ?? 0) + 1);
  }
  return [...count].map(([key, n]) => {
    const i = Math.floor(key / 1000);
    const j = key % 1000;
    return { i, j, n, share: n / (members[i] * members[j]) };
  });
})();

interface Beam {
  i: number;
  j: number;
  power: number;
  delay: number;
  dur: number;
}

/** `panel` is the results panel: while it floats over the sky, the globe keeps clear of it. */
export function createScene(el: HTMLElement, panel: HTMLElement | null, hud: HTMLElement | null, onHover: (text: string | null, x: number, y: number) => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, stencil: false, powerPreference: "high-performance" });
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);
  const canvas = renderer.domElement;
  el.prepend(canvas);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#04020a");
  const camera = new THREE.PerspectiveCamera(50, 1, 1, 9000);

  const composer = new EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType });
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(
    new EffectPass(
      camera,
      new BloomEffect({
        blendFunction: BlendFunction.ADD,
        mipmapBlur: true,
        intensity: 1.1,
        luminanceThreshold: 0.22,
        luminanceSmoothing: 0.25,
        radius: 0.7,
      }),
      new VignetteEffect({ offset: 0.25, darkness: 0.8 }),
    ),
  );

  const uTime = { value: 0 };
  const uPlay = { value: 0 };
  const uScale = { value: 1 };
  const uDpr = { value: dpr };
  const uBeam = { value: dpr }; // beam width: thinner when the globe is small
  const uResolution = { value: new THREE.Vector2(1, 1) };
  const display = getComputedStyle(el).getPropertyValue("--font-jakarta").trim() || "sans-serif";

  // ---- Always there: far stars, the haze that gives the sphere its shape, the Hammamet beacon
  const tone = new THREE.Color();
  const dust = (n: number, seed: number, put: (r: () => number) => { at: THREE.Vector3; size: number }) => {
    const r = random(seed);
    const p: number[] = [];
    const c: number[] = [];
    const s: number[] = [];
    for (let i = 0; i < n; i++) {
      const d = put(r);
      p.push(d.at.x, d.at.y, d.at.z);
      c.push(tone.r, tone.g, tone.b);
      s.push(d.size);
    }
    return geometry({ position: [p, 3], aColor: [c, 3], aSize: [s, 1] });
  };
  const backdrop = always(
    new THREE.Points(
      dust(2600, 3, (r) => {
        const at = new THREE.Vector3(gaussian(r), gaussian(r), gaussian(r)).setLength(5000);
        tone.set(r() < 0.7 ? "#e9e2ff" : r() < 0.5 ? "#b996ff" : "#8fa8ff").multiplyScalar(0.25 + r() * 0.5);
        return { at, size: ((0.9 + Math.pow(r(), 4) * 2.2) * 5000) / 900 };
      }),
      additive(glsl.dustVertex, glsl.dustFragment, { uScale: { value: 900 }, uOpacity: { value: 1 } }),
    ),
  );
  const haze = always(
    new THREE.Points(
      dust(window.matchMedia("(pointer: coarse)").matches ? 3500 : 6000, 11, (r) => {
        const at = new THREE.Vector3(gaussian(r), gaussian(r), gaussian(r)).setLength(R * (1.04 + Math.pow(r(), 2.2) * 0.4));
        tone
          .copy(r() < 0.7 ? VIOLET : MAGENTA)
          .lerp(LILAC, r() * 0.4)
          .multiplyScalar(0.25 + r() * 0.35);
        return { at, size: 1 + Math.pow(r(), 3) * 2.5 };
      }),
      additive(glsl.dustVertex, glsl.dustFragment, { uScale, uOpacity: { value: 0.8 } }),
    ),
  );
  const la = (HAMMAMET.lat * Math.PI) / 180;
  const lo = (HAMMAMET.lon * Math.PI) / 180;
  const hammamet = new THREE.Vector3(Math.cos(la) * Math.cos(lo), Math.sin(la), -Math.cos(la) * Math.sin(lo));
  const beaconGlow = { value: 1.6 };
  const beacon = always(
    new THREE.Points(
      geometry({ position: [hammamet.clone().multiplyScalar(R * 1.01).toArray(), 3], aRadius: [[3.5], 1], aColor: [[1, 0.35, 0.9], 3] }),
      additive(glsl.nebulaVertex, glsl.nebulaFragment, { uScale, uOpacity: beaconGlow }),
    ),
  );
  scene.add(backdrop, haze, beacon);

  // ---- Participants, grouped by branch: the dim background of one person's constellation
  const people = new THREE.Group();
  scene.add(people);
  const seed = random(99);
  people.add(
    always(
      new THREE.Points(
        geometry({
          position: [systems.flatMap((s) => s.pos), 3],
          aRadius: [systems.map((s) => s.radius * 0.75), 1],
          aColor: [systems.flatMap((_, i) => TINTS[i % TINTS.length].toArray()), 3],
        }),
        additive(glsl.nebulaVertex, glsl.nebulaFragment, { uScale, uOpacity: { value: 0.05 } }),
      ),
    ),
    always(
      new THREE.LineSegments(
        linkLines(),
        additive(
          /* glsl */ `
          varying float vFace;
          void main() {
            vFace = smoothstep(-0.35, 0.35, dot(normalize(position), normalize(cameraPosition - position)));
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
          /* glsl */ `
          uniform float uOpacity;
          uniform vec3 uColor;
          varying float vFace;
          void main() { gl_FragColor = vec4(uColor * uOpacity * (0.2 + 0.8 * vFace), 1.0); }`,
          { uOpacity: { value: 0.012 }, uColor: { value: new THREE.Color("#8a4dff") } },
        ),
      ),
    ),
    always(
      new THREE.Points(
        geometry({ position: [pos, 3], aSeed: [sb.map(() => seed()), 1] }),
        additive(glsl.starVertex, glsl.starFragment, { uScale, uTime, uSize: { value: 2.4 }, uColor: { value: GREY } }),
      ),
    ),
  );

  // ---- Names
  const name = (text: string, font: string, height: number, look: { pad: number; color: string; shadow: string; blur: number; spacing?: string; pill?: string }, attenuate: boolean) => {
    const c = document.createElement("canvas");
    const ctx = c.getContext("2d")!;
    const set = () => {
      ctx.font = font;
      if (look.spacing && "letterSpacing" in ctx) ctx.letterSpacing = look.spacing;
    };
    set();
    c.width = Math.ceil(ctx.measureText(text).width) + look.pad * 2;
    c.height = height;
    set(); // resizing a canvas clears its state
    if (look.pill) {
      ctx.fillStyle = look.pill;
      ctx.roundRect(0, 0, c.width, height, height / 2);
      ctx.fill();
    }
    ctx.textBaseline = "middle";
    ctx.fillStyle = look.color;
    ctx.shadowColor = look.shadow;
    ctx.shadowBlur = look.blur;
    ctx.fillText(text, look.pad, height * 0.53);
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const o = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, depthTest: false, sizeAttenuation: attenuate }));
    return { o, aspect: c.width / c.height };
  };
  const pin = (text: string, at: THREE.Vector3, lift: number) => {
    const p = name(text, `600 40px ${display}`, 60, { pad: 22, color: "rgb(235, 224, 255)", shadow: "rgba(155, 48, 255, 0.9)", blur: 8, pill: "rgba(12, 6, 26, 0.78)" }, false);
    p.o.position.copy(at);
    p.o.center.set(0.5, lift);
    p.o.visible = false;
    p.o.renderOrder = 1; // over the beams
    return p;
  };

  let dead = false;
  const clusterNames: { o: THREE.Sprite; max: number }[] = [];
  void document.fonts
    .load(`600 56px ${display}`)
    .catch(() => {})
    .then(() => {
      if (dead) return;
      const add = (text: string, color: string, at: THREE.Vector3, h: number, max: number) => {
        const { o, aspect } = name(
          text.toUpperCase(),
          `600 56px ${display}`,
          84,
          { pad: 12, color, shadow: "rgba(155, 48, 255, 0.9)", blur: 14, spacing: "4px" },
          true,
        );
        o.scale.set(h * aspect, h, 1);
        o.position.copy(at);
        clusterNames.push({ o, max });
        people.add(o);
      };
      for (const s of systems) {
        const c = new THREE.Vector3(s.pos[0], s.pos[1], s.pos[2]);
        const h = clamp(s.radius * 0.22, 6, 11);
        add(s.name, "rgb(222, 205, 255)", c.setLength(c.length() + s.radius * 0.35 + h), h, 0.85);
      }
      add("TSYP 14 · Hammamet", "rgb(255, 170, 240)", hammamet.clone().multiplyScalar(R * 1.06), 4.5, 0.75);
    });

  // ---- Layers that come and go
  const dispose = (root: THREE.Object3D) => {
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      // Every sprite shares one built-in geometry: leave that one alone.
      if (!(o instanceof THREE.Sprite)) m.geometry?.dispose();
      const material = m.material as (THREE.Material & { map?: THREE.Texture | null }) | undefined;
      material?.map?.dispose();
      material?.dispose();
    });
    root.removeFromParent();
  };
  let layer: THREE.Group | null = null;
  let self: THREE.Mesh | null = null;
  let pins: { o: THREE.Sprite; aspect: number; from: number }[] = [];
  let playFrom = 0;

  /** The zoomed-out view: one star per branch, beams drawn one after the other. */
  function beams(list: Beam[], allLit = false) {
    const group = new THREE.Group();
    const ignite = new Array<number>(branches.length).fill(allLit ? -100 : 1e9);
    const weight = new Array<number>(branches.length).fill(0);
    for (const b of list) {
      ignite[b.i] = Math.min(ignite[b.i], b.delay);
      ignite[b.j] = Math.min(ignite[b.j], b.delay + b.dur * 0.5);
      weight[b.i] += b.power;
      weight[b.j] += b.power;
    }
    const top = Math.max(1e-6, ...weight);
    group.add(
      always(
        new THREE.Mesh(
          ribbon(96, list.length, {
            iStart: [list.flatMap((b) => branchAt[b.i].toArray()), 3],
            iEnd: [list.flatMap((b) => branchAt[b.j].toArray()), 3],
            iPower: [list.map((b) => b.power), 1],
            iDelay: [list.map((b) => b.delay), 1],
            iDur: [list.map((b) => b.dur), 1],
          }),
          additive(glsl.beamVertex, glsl.beamFragment, { uTime, uPlay, uLift: { value: R * ARC_LIFT }, uDpr: uBeam, uResolution }),
        ),
      ),
      always(
        new THREE.Points(
          geometry({
            position: [branchAt.flatMap((p) => p.toArray()), 3],
            aSize: [weight.map((x) => 17 + 9 * Math.sqrt(x / top)), 1],
            aIgnite: [ignite, 1],
          }),
          additive(glsl.branchStarVertex, glsl.branchStarFragment, {
            uDpr,
            uPlay,
            uColor: { value: VIOLET },
            uCore: { value: WHITE },
            uGrey: { value: GREY },
          }),
        ),
      ),
    );
    pins = branches
      .map((text, i) => ({ text, i }))
      .filter(({ i }) => ignite[i] < 1e8)
      .sort((a, b) => weight[b.i] - weight[a.i]) // the strongest keep their name where two would overlap
      .map(({ text, i }) => {
        const p = pin(text.length > 22 ? `${text.slice(0, 21)}…` : text, branchAt[i], 1.5);
        group.add(p.o);
        return { ...p, from: ignite[i] + 0.6 };
      });
    return group;
  }

  /** One person's constellation: their star, lightning to everyone they met, and those stars flaring. */
  function constellation(me: number, text: string) {
    const peers: number[] = [];
    for (let e = 0; e < edges.length; e += 2) {
      if (edges[e] === me) peers.push(edges[e + 1]);
      else if (edges[e + 1] === me) peers.push(edges[e]);
    }
    const group = new THREE.Group();
    const at = star(me);
    const r = random(me + 1);
    const born = peers.map((_, k) => (still ? -100 : uTime.value + 0.5 + (k / peers.length) * 2.2));
    const none = peers.map(() => 0);
    const uLineDur = { value: LINE_SECONDS };
    // Hundreds of links leave these stars: calmer lines than the app draws for a handful.
    const calm = clamp(Math.sqrt(40 / peers.length), 0.3, 1);

    const quad = new THREE.PlaneGeometry(1, 1);
    const flares = new THREE.InstancedBufferGeometry();
    flares.setIndex(quad.index);
    flares.setAttribute("position", quad.attributes.position);
    flares.setAttribute("uv", quad.attributes.uv);
    flares.setAttribute("iPos", new THREE.InstancedBufferAttribute(new Float32Array(spots(peers)), 3));
    flares.setAttribute("iBorn", new THREE.InstancedBufferAttribute(new Float32Array(born), 1));
    flares.setAttribute("iSel", new THREE.InstancedBufferAttribute(new Float32Array(none), 1));
    flares.instanceCount = peers.length;

    self = always(
      new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        additive(glsl.selfVertex, glsl.selfFragment, { uTime, uColor: { value: VIOLET }, uCore: { value: WHITE } }),
      ),
    );
    self.position.copy(at);
    const tag = pin(text, at, 3);
    group.add(
      always(
        new THREE.Mesh(
          ribbon(64, peers.length, {
            iStart: [peers.flatMap(() => at.toArray()), 3],
            iEnd: [spots(peers), 3],
            iBorn: [born, 1],
            iSeed: [peers.map(() => r()), 1],
            iSel: [none, 1],
          }),
          additive(glsl.lightningVertex, glsl.lightningFragment, {
            uTime,
            uLineDur,
            uResolution,
            uWidth: { value: 3 * dpr * Math.max(0.6, calm) },
            uLift: { value: R * ARC_LIFT },
            uCore: { value: CORE.clone().multiplyScalar(calm) },
            uGlow: { value: VIOLET.clone().multiplyScalar(calm) },
          }),
        ),
      ),
      always(
        new THREE.Mesh(
          flares,
          additive(glsl.peerVertex, glsl.peerFragment, {
            uTime,
            uLineDur,
            uSize: { value: 12 * Math.max(0.5, calm) },
            uRefDist: { value: 300 },
            uColor: { value: MAGENTA },
            uCore: { value: WHITE },
          }),
        ),
      ),
      self,
      tag.o,
    );
    pins = [{ ...tag, from: 0 }];
    return group;
  }

  // ---- Camera
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cam = { az: 0.35, el: 0.3, dist: 2.2, reach: 1.75 };
  let goal: { az: number; el: number } | null = null;
  let drifting = true;
  let idleAt = 0;
  let w = 1;
  let h = 1;
  // The globe sits in the middle of the free space between the connection count and the results panel.
  let left = 0;
  let right = 1;

  const resize = () => {
    w = el.clientWidth || 1;
    h = el.clientHeight || 1;
    const beside = panel !== null && getComputedStyle(panel).position === "absolute";
    left = beside && hud ? hud.offsetLeft + hud.offsetWidth : 0;
    right = beside ? panel.offsetLeft : w;
    composer.setSize(w, h);
    uBeam.value = dpr * clamp(Math.min(h, right - left) / 800, 0.35, 1);
    uResolution.value.set(w * dpr, h * dpr);
    camera.aspect = w / h;
    uScale.value = (h * dpr) / (2 * Math.tan((camera.fov * Math.PI) / 360));
  };
  const placeCamera = () => {
    const half = (camera.fov * Math.PI) / 360;
    const fit = Math.min(half, Math.atan((Math.tan(half) * (right - left)) / h));
    camera.position
      .set(Math.cos(cam.el) * Math.sin(cam.az), Math.sin(cam.el), Math.cos(cam.el) * Math.cos(cam.az))
      .multiplyScalar((R * cam.dist) / Math.sin(fit));
    camera.lookAt(0, 0, 0);
    // On phones the numbers sit above the globe, so it moves down.
    camera.setViewOffset(w, h, w / 2 - (left + right) / 2, w < 640 ? -h * 0.06 : 0, w, h);
    camera.updateMatrixWorld();
  };

  // ---- Pointer: drag to turn, hover for a participant's branch
  let drag: { x: number; y: number } | null = null;
  let mouse: { x: number; y: number } | null = null;
  const down = (e: PointerEvent) => {
    drag = { x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    mouse = e.pointerType === "mouse" ? { x: e.clientX - r.left, y: e.clientY - r.top } : null;
    if (!drag) return;
    goal = null;
    cam.az -= (e.clientX - drag.x) * 0.005;
    cam.el = clamp(cam.el + (e.clientY - drag.y) * 0.005, -1.25, 1.25);
    drag = { x: e.clientX, y: e.clientY };
    idleAt = performance.now() + 2500;
  };
  const up = () => (drag = null);
  const leave = () => (mouse = null);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("pointerleave", leave);

  const v = new THREE.Vector3();
  const n = new THREE.Vector3();
  const facing = (at: THREE.Vector3) => n.copy(at).normalize().dot(v.copy(camera.position).sub(at).normalize());
  const toScreen = (at: THREE.Vector3) => {
    v.copy(at).project(camera);
    return { x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h };
  };
  const probe = new THREE.Vector3();

  let last = performance.now();
  let frames = 0;
  let spent = 0;
  const frame = (now: number) => {
    const dt = Math.min(0.25, Math.max(0, (now - last) / 1000));
    // Too slow for this machine: draw fewer pixels.
    spent += dt;
    if (++frames === 60) {
      if (spent > 2 && dpr > 1) {
        dpr = uDpr.value = Math.max(1, dpr - 0.5);
        renderer.setPixelRatio(dpr);
        resize();
      }
      frames = spent = 0;
    }
    last = now;
    if (!still) uTime.value += dt;
    uPlay.value = still ? 1e6 : (now - playFrom) / 1000;

    const k = still ? 1 : Math.min(1, dt * 2.4);
    if (goal) {
      cam.az += Math.atan2(Math.sin(goal.az - cam.az), Math.cos(goal.az - cam.az)) * k;
      cam.el += (goal.el - cam.el) * k;
    } else if (drifting && !drag && !mouse && !still && now > idleAt) cam.az += dt * 0.05;
    cam.dist += (cam.reach - cam.dist) * k;
    placeCamera();

    backdrop.position.copy(camera.position);
    beaconGlow.value = 1.2 + Math.sin(uTime.value * 2.4) * 0.6;
    if (self) {
      self.quaternion.copy(camera.quaternion);
      self.scale.setScalar(30 * Math.max(1, camera.position.distanceTo(self.position) / 380));
    }

    for (const { o, max } of clusterNames)
      o.material.opacity = max * 0.5 * (0.12 + 0.88 * THREE.MathUtils.smoothstep(facing(o.position), -0.2, 0.3));
    const px = self ? 26 : 20;
    const unit = (2 * Math.tan((camera.fov * Math.PI) / 360)) / h;
    const taken: [number, number, number, number][] = [];
    for (const { o, aspect, from } of pins) {
      o.scale.set(px * aspect * unit, px * unit, 1);
      const front = facing(o.position) > 0.05;
      const { x, y } = toScreen(o.position);
      const b: [number, number, number, number] = [x - (px * aspect) / 2, y, x + (px * aspect) / 2, y + px];
      o.visible = front && uPlay.value >= from && !taken.some((t) => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]);
      if (o.visible) taken.push(b);
    }
    composer.render(dt);

    let best = -1;
    if (mouse && !drag && people.visible) {
      let near = 14 * 14;
      for (let i = 0; i < STARS; i++) {
        probe.fromArray(pos, i * 3);
        if (probe.dot(camera.position) < 0) continue;
        const { x, y } = toScreen(probe);
        const d = (x - mouse.x) ** 2 + (y - mouse.y) ** 2;
        if (d < near) {
          near = d;
          best = i;
        }
      }
    }
    if (best >= 0 && mouse) onHover(`${branches[sb[best]]} · ${degree[best]} connection${degree[best] === 1 ? "" : "s"}`, mouse.x, mouse.y);
    else onHover(null, 0, 0);
  };

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(el);
  // Only draw while it is on screen.
  const io = new IntersectionObserver(([e]) => {
    last = performance.now();
    renderer.setAnimationLoop(e.isIntersecting ? frame : null);
  });
  io.observe(el);

  return {
    show(focus: Focus) {
      if (layer) dispose(layer);
      layer = self = null;
      pins = [];
      goal = null;
      playFrom = performance.now();
      drifting = !focus;
      // The long arcs of these views reach further out than the globe itself.
      cam.reach = focus?.kind === "pair" ? 1.55 : 1.75;
      people.visible = focus?.kind === "person";
      let face: THREE.Vector3 | null = null;
      if (focus?.kind === "person") {
        layer = constellation(focus.star, focus.label);
        face = star(focus.star);
      } else if (focus?.kind === "pair") {
        const i = branches.indexOf(focus.a);
        const j = branches.indexOf(focus.b);
        layer = beams([{ i, j, power: 0.85, delay: 0.5, dur: 2.2 }]);
        face = branchAt[i].clone().normalize().add(branchAt[j].clone().normalize());
        if (face.lengthSq() < 0.05) face.copy(branchAt[i]);
      } else if (focus?.kind === "branch") {
        const i = branches.indexOf(focus.sb);
        const own = branchLinks.filter((l) => l.i === i || l.j === i).sort((a, b) => b.n - a.n);
        layer = beams(
          own.map((l, k) => ({
            i,
            j: l.i === i ? l.j : l.i,
            power: 0.12 + 0.55 * Math.sqrt(l.n / own[0].n),
            delay: 0.5 + (k / own.length) * 2.2,
            dur: 1.5,
          })),
        );
        face = branchAt[i].clone();
      } else {
        // Every branch and every link between branches, the strongest last.
        layer = beams(
          [...branchLinks]
            .sort((a, b) => a.n - b.n)
            .map((l, k, all) => ({ i: l.i, j: l.j, power: Math.sqrt(Math.min(l.share, 1)), delay: 0.2 + (k / all.length) * 2.5, dur: 1 })),
          true,
        );
      }
      scene.add(layer);
      if (face) {
        face.normalize();
        goal = {
          az: Math.atan2(face.x, face.z) + (focus?.kind === "pair" ? 0 : 0.35),
          el: clamp(Math.asin(face.y), -0.9, 0.9),
        };
      }
    },
    destroy() {
      dead = true;
      io.disconnect();
      ro.disconnect();
      renderer.setAnimationLoop(null);
      dispose(scene);
      composer.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
