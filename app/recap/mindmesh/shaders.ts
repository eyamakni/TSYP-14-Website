/**
 * All custom GLSL. Everything is drawn with additive blending and no depth writes,
 * so draw order never matters and the bloom pass turns bright cores into glow.
 * `uScale` = drawing-buffer height / (2 * tan(fov / 2)): converts world size at a
 * given depth into pixels.
 */

export const dustVertex = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  uniform float uScale;
  varying vec3 vColor;
  varying float vFade;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = aSize * uScale / -mv.z;
    vFade = clamp(size / 1.5, 0.12, 1.0);   // sub-pixel dust fades instead of flickering
    gl_PointSize = clamp(size, 1.0, 40.0);
    vColor = aColor;
  }
`;

export const dustFragment = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vFade;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float a = exp(-dot(p, p) * 16.0);
    if (a < 0.02) discard;
    gl_FragColor = vec4(vColor * a * vFade * uOpacity, 1.0);
  }
`;

export const starVertex = /* glsl */ `
  attribute float aSeed;
  uniform float uScale;
  uniform float uTime;
  uniform float uSize;
  varying float vTwinkle;
  varying float vFade;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    vTwinkle = 0.7 + 0.3 * sin(uTime * (0.8 + aSeed * 2.2) + aSeed * 60.0);
    float size = uSize * uScale / -mv.z;
    vFade = clamp(size / 2.5, 0.35, 1.0);
    gl_PointSize = clamp(size, 2.5, 34.0);
  }
`;

export const starFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vTwinkle;
  varying float vFade;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r2 = dot(p, p);
    float core = exp(-r2 * 70.0);
    float halo = exp(-r2 * 14.0) * 0.35;
    float a = (core * 1.4 + halo) * vTwinkle * vFade;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor * a, 1.0);
  }
`;

export const nebulaVertex = /* glsl */ `
  attribute float aRadius;
  attribute vec3 aColor;
  uniform float uScale;
  varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aRadius * 3.4 * uScale / -mv.z, 2.0, 900.0);
    vColor = aColor;
  }
`;

export const nebulaFragment = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float a = exp(-dot(p, p) * 9.0) - 0.105;
    if (a <= 0.0) discard;
    gl_FragColor = vec4(vColor * a * uOpacity, 1.0);
  }
`;

/** Your own star: a billboard quad with a hot core, pulsing halo and diffraction spikes. */
export const selfVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const selfFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform vec3 uCore;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv - 0.5;
    float r = length(p);
    float pulse = 0.82 + 0.18 * sin(uTime * 2.1);
    float core = exp(-r * r * 1400.0) * 3.0;
    float halo = exp(-r * r * 45.0) * 0.5 * pulse;
    float a = atan(p.y, p.x) + uTime * 0.12;
    float spikes = pow(abs(cos(a * 2.0)), 90.0) * exp(-r * 8.0) * 1.4;
    float spikes2 = pow(abs(cos(a * 2.0 + 0.785)), 120.0) * exp(-r * 16.0) * 0.6;
    float ringR = 0.16 + 0.025 * sin(uTime * 1.4);
    float ring = (1.0 - smoothstep(0.0, 0.01, abs(r - ringR))) * 0.25 * pulse;
    float i = core + halo + spikes + spikes2 + ring;
    vec3 col = mix(uColor, uCore, clamp(core + spikes * 0.4, 0.0, 1.0)) * i;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Connected stars: instanced camera-facing quads. They stay invisible until their
 * line arrives, then pop in with a flare and an expanding shock ring.
 */
export const peerVertex = /* glsl */ `
  attribute vec3 iPos;
  attribute float iBorn;
  attribute float iSel;
  uniform float uTime;
  uniform float uLineDur;
  uniform float uSize;
  uniform float uRefDist;
  varying vec2 vUv;
  varying float vFlare;
  varying float vAge;
  varying float vSel;

  // No pow() on negative bases: undefined in GLSL, NaN on ANGLE/Direct3D.
  float easeOutBack(float x) {
    float c1 = 1.70158;
    float c3 = c1 + 1.0;
    float t = x - 1.0;
    return 1.0 + c3 * t * t * t + c1 * t * t;
  }

  void main() {
    vec4 mvCenter = modelViewMatrix * vec4(iPos, 1.0);
    float age = uTime - (iBorn + uLineDur);
    float appear = clamp(age / 0.7, 0.0, 1.0);
    float flare = age > 0.0 ? exp(-age * 1.6) : 0.0;
    float s = uSize * (appear > 0.0 ? easeOutBack(appear) : 0.0) * (1.0 + iSel * 0.7);
    s += flare * uSize * 5.0;
    s *= max(1.0, -mvCenter.z / uRefDist);
    vec4 mv = mvCenter + vec4(position.xy * s, 0.0, 0.0);
    gl_Position = projectionMatrix * mv;
    vUv = uv;
    vFlare = flare;
    vAge = max(age, 0.0);
    vSel = iSel;
  }
`;

export const peerFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform vec3 uCore;
  varying vec2 vUv;
  varying float vFlare;
  varying float vAge;
  varying float vSel;
  void main() {
    vec2 p = vUv - 0.5;
    float r = length(p);
    float core = exp(-r * r * 140.0) * (2.4 + vFlare * 3.0);
    float halo = exp(-r * r * 16.0) * (0.6 + vSel * 0.35);
    float ringR = 0.06 + vAge * 0.45;
    float ring = (1.0 - smoothstep(0.0, 0.025, abs(r - ringR))) * vFlare * 1.6;
    float selRing = (1.0 - smoothstep(0.0, 0.012, abs(r - 0.3 - 0.015 * sin(uTime * 3.0)))) * vSel * 0.6;
    float i = core + halo + ring + selRing;
    if (i < 0.01) discard;
    vec3 col = mix(uColor, uCore, clamp(core * 0.6, 0.0, 1.0)) * i;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Lightning ribbons. One instance per connection; each vertex knows its position
 * along the line (aT) and side (aSide). The path is an arc over the globe plus a calm
 * flowing wave and a jagged crackle that re-rolls ~14x/s, pinned at both ends.
 * Width is in screen pixels so lines read the same at any zoom.
 */
export const lightningVertex = /* glsl */ `
  attribute float aT;
  attribute float aSide;
  attribute vec3 iStart;
  attribute vec3 iEnd;
  attribute float iBorn;
  attribute float iSeed;
  attribute float iSel;
  uniform float uTime;
  uniform float uLineDur;
  uniform vec2 uResolution;
  uniform float uWidth;
  uniform float uLift;
  varying float vT;
  varying float vSide;
  varying float vProgress;
  varying float vSeed;
  varying float vSel;
  varying float vForming;

  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  float vnoise(float x) {
    float i = floor(x);
    return mix(hash(i), hash(i + 1.0), fract(x)) * 2.0 - 1.0;
  }

  // Great-circle arc around the globe (origin), lifted higher the farther apart the
  // two stars are, so lines bow around the globe instead of cutting through it.
  vec3 pointAt(float t, float crackle, float amp) {
    float ra = length(iStart);
    float rb = length(iEnd);
    vec3 na = iStart / ra;
    vec3 nb = iEnd / rb;
    float c = clamp(dot(na, nb), -1.0, 1.0);
    float w = acos(c);
    vec3 perp = nb - na * c;
    float pl = length(perp);
    perp = pl > 1e-4 ? perp / pl : normalize(cross(na, abs(na.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 dir = cos(t * w) * na + sin(t * w) * perp;
    float env = sin(3.14159265 * t);
    vec3 base = dir * (mix(ra, rb, t) + uLift * w * env);
    vec3 n1 = cross(na, perp);
    vec3 n2 = dir;
    float w1 = sin(t * 9.0 + uTime * 1.6 + iSeed * 6.28) * 0.5 + sin(t * 23.0 - uTime * 2.3 + iSeed * 3.1) * 0.25;
    float w2 = cos(t * 7.0 - uTime * 1.3 + iSeed * 4.0) * 0.5 + sin(t * 19.0 + uTime * 2.9 + iSeed) * 0.25;
    float tick = floor(uTime * 14.0 + iSeed * 10.0);
    float j1 = vnoise(t * 22.0 + tick * 17.13 + iSeed * 31.0) + 0.5 * vnoise(t * 57.0 + tick * 7.7);
    float j2 = vnoise(t * 22.0 + tick * 5.31 + iSeed * 13.0 + 100.0) + 0.5 * vnoise(t * 57.0 + tick * 3.3 + 50.0);
    vec3 off = n1 * (w1 * 0.3 + j1 * crackle) + n2 * (w2 * 0.3 + j2 * crackle);
    return base + off * amp * env;
  }

  vec2 toScreen(vec3 p) {
    vec4 c = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    return c.xy / max(c.w, 1e-3);
  }

  void main() {
    float age = uTime - iBorn;
    float progress = clamp(age / uLineDur, 0.0, 1.0);
    progress = 1.0 - (1.0 - progress) * (1.0 - progress);
    float forming = 1.0 - smoothstep(uLineDur, uLineDur + 1.4, age);
    float slot = uTime * 0.35 + iSeed * 13.0;
    float burst = step(0.88, hash(floor(slot) * 1.7 + iSeed * 91.0)) * (1.0 - fract(slot));
    float crackle = 0.12 + forming * 0.85 + burst * 0.45 + iSel * 0.25;
    float amp = clamp(length(iEnd - iStart) * 0.02, 0.4, 5.0);

    vec3 p = pointAt(aT, crackle, amp);
    float eps = 1.0 / 64.0;
    vec2 sa = toScreen(pointAt(max(aT - eps, 0.0), crackle, amp));
    vec2 sb = toScreen(pointAt(min(aT + eps, 1.0), crackle, amp));
    vec2 dirPx = (sb - sa) * uResolution;
    float len = length(dirPx);
    vec2 dir = len > 1e-5 ? dirPx / len : vec2(1.0, 0.0);
    vec2 normal = vec2(-dir.y, dir.x);

    vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    float width = uWidth * (1.0 + forming * 0.9 + iSel * 0.7);
    clip.xy += normal * aSide * width / uResolution * 2.0 * clip.w;
    gl_Position = clip;

    vT = aT;
    vSide = aSide;
    vProgress = progress;
    vSeed = iSeed;
    vSel = iSel;
    vForming = forming * step(0.0, age);
  }
`;

export const lightningFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uCore;
  uniform vec3 uGlow;
  varying float vT;
  varying float vSide;
  varying float vProgress;
  varying float vSeed;
  varying float vSel;
  varying float vForming;
  void main() {
    if (vT > vProgress) discard;
    float d = abs(vSide);
    float core = exp(-d * d * 30.0);
    float glow = exp(-d * d * 4.0) * 0.5;
    float head = (1.0 - smoothstep(0.0, 0.07, vProgress - vT)) * step(vProgress, 0.999) * 4.0;
    float pulseT = fract(uTime * 0.22 + vSeed);
    float dp = (vT - pulseT) * 16.0;
    float pulse = exp(-dp * dp) * 0.9;
    float flicker = 0.85 + 0.15 * sin(uTime * 37.0 + vSeed * 50.0) * sin(uTime * 23.0 + vT * 9.0);
    float energy = 0.55 + pulse + head + vForming * 0.9 + vSel * 0.5;
    vec3 col = (uCore * core * energy + uGlow * glow * (0.7 + head * 0.5 + vSel)) * flicker;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/** The zoomed-out view: a star per student branch and glittering beams between them. */
export const branchStarVertex = /* glsl */ `
  attribute float aSize;
  attribute float aIgnite;
  uniform float uDpr;
  uniform float uPlay;
  varying float vLit;
  varying float vFlash;
  varying float vFace;
  void main() {
    float since = uPlay - aIgnite;
    vLit = smoothstep(0.0, 1.2, since);
    vFlash = since > 0.0 ? exp(-since * 2.0) : 0.0;
    vec3 n = normalize((modelMatrix * vec4(position, 1.0)).xyz);
    vFace = smoothstep(-0.35, 0.35, dot(n, normalize(cameraPosition - position)));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uDpr * mix(0.45, 1.0, vLit) * (1.0 + 0.6 * vFlash);
  }
`;

export const branchStarFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uCore;
  uniform vec3 uGrey;
  varying float vLit;
  varying float vFlash;
  varying float vFace;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float core = smoothstep(0.42, 0.12, d);
    float halo = pow(max(0.0, 1.0 - d), 2.0);
    vec3 tint = mix(uGrey * 1.6, uColor, vLit);
    vec3 coreColor = mix(uGrey * 1.8, uCore, vLit);
    vec3 c = coreColor * core * (0.55 + 0.6 * vLit) + tint * halo * (0.7 + 0.9 * vLit);
    gl_FragColor = vec4(c * (0.3 + 0.7 * vFace) * (1.0 + 1.2 * vFlash), 1.0);
  }
`;

export const beamVertex = /* glsl */ `
  attribute float aT;
  attribute float aSide;
  attribute vec3 iStart;
  attribute vec3 iEnd;
  attribute float iPower;
  attribute float iDelay;
  attribute float iDur;
  uniform float uLift;
  uniform float uDpr;
  uniform float uPlay;
  uniform vec2 uResolution;
  varying float vT;
  varying float vSide;
  varying float vPower;
  varying float vSeed;
  varying float vP;

  // The same arc around the globe as the app.
  vec3 pointAt(float t) {
    float ra = length(iStart);
    float rb = length(iEnd);
    vec3 na = iStart / ra;
    vec3 nb = iEnd / rb;
    float c = clamp(dot(na, nb), -1.0, 1.0);
    float w = acos(c);
    vec3 perp = nb - na * c;
    perp = length(perp) > 1e-4 ? normalize(perp) : normalize(cross(na, vec3(0.0, 1.0, 0.0)));
    return (cos(t * w) * na + sin(t * w) * perp) * (mix(ra, rb, t) + uLift * w * sin(3.14159265 * t));
  }

  vec2 toScreen(vec3 p) {
    vec4 c = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    return c.xy / max(c.w, 1e-3);
  }

  void main() {
    if (uPlay < iDelay) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    float raw = clamp((uPlay - iDelay) / iDur, 0.0, 1.0);
    vP = 1.0 - pow(1.0 - raw, 3.0);
    vec2 d = (toScreen(pointAt(min(aT + 0.02, 1.0))) - toScreen(pointAt(max(aT - 0.02, 0.0)))) * uResolution;
    vec2 dir = length(d) > 1e-5 ? normalize(d) : vec2(1.0, 0.0);
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(pointAt(aT), 1.0);
    float width = uDpr * (1.4 + 6.0 * iPower);
    clip.xy += vec2(-dir.y, dir.x) * aSide * width / uResolution * 2.0 * clip.w;
    gl_Position = clip;
    vT = aT;
    vSide = aSide;
    vPower = iPower;
    vSeed = fract(sin(dot(iStart + iEnd, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  }
`;

export const beamFragment = /* glsl */ `
  uniform float uTime;
  varying float vT;
  varying float vSide;
  varying float vPower;
  varying float vSeed;
  varying float vP;
  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  void main() {
    // A beam is drawn from one branch toward the other.
    if (vT > vP) discard;
    float across = max(0.0, 1.0 - abs(vSide));
    float beam = pow(across, 1.6) * (0.35 + 0.75 * vPower);
    // Glitter: sparks running along the beam, more and brighter the stronger the link.
    float cell = floor(vT * 60.0 - uTime * 9.0);
    float twinkle = 0.5 + 0.5 * sin(uTime * 11.0 + cell * 2.4);
    float spark = step(1.0 - 0.3 * vPower, hash(cell + vSeed * 91.0)) * twinkle * vPower * across * 2.2;
    float head = exp(-pow((vP - vT) * 14.0, 2.0)) * (1.0 - step(0.999, vP)) * across * 0.6;
    vec3 color = mix(vec3(0.55, 0.3, 1.0), vec3(1.0, 0.86, 1.0), vPower);
    gl_FragColor = vec4(color * beam + vec3(1.0, 0.95, 1.0) * (spark + head), 1.0);
  }
`;
