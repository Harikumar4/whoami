import { useEffect, useRef, useState } from "react";

/**
 * Image harmonization, as a toy. A balloon is pasted onto a landscape that runs from day to night.
 * Pasted as-is it looks cut out; harmonized, its brightness, warmth, saturation and tint adapt it to the light of wherever it is. Drag it, or flip the switch.
 */

// scene lighting at points along the scene (t = 0 day … 1 night)
type Light = { b: number; warm: number; sat: number; tint: number };
const STOPS: [number, Light][] = [
  [0.0, { b: 1.0, warm: 0.0, sat: 1.0, tint: 0 }],
  [0.38, { b: 0.97, warm: 0.5, sat: 1.12, tint: -8 }],
  [0.66, { b: 0.78, warm: 0.32, sat: 0.95, tint: -38 }],
  [1.0, { b: 0.52, warm: 0.35, sat: 0.75, tint: 195 }],
];

function lightAt(t: number): Light {
  for (let i = 0; i < STOPS.length - 1; i++) {
    const [t0, a] = STOPS[i];
    const [t1, z] = STOPS[i + 1];
    if (t <= t1) {
      const k = Math.max(0, (t - t0) / (t1 - t0));
      const mix = (p: number, q: number) => p + (q - p) * k;
      return { b: mix(a.b, z.b), warm: mix(a.warm, z.warm), sat: mix(a.sat, z.sat), tint: mix(a.tint, z.tint) };
    }
  }
  return STOPS[STOPS.length - 1][1];
}

const BW = 62;
const BH = 86;
const ENVELOPE = "M31 2 C 52 2, 60 20, 58 32 C 56 46, 40 56, 36 62 L 26 62 C 22 56, 6 46, 4 32 C 2 20, 10 2, 31 2 Z";

function Balloon() {
  return (
    <svg viewBox="0 0 62 86" width={BW} height={BH} aria-hidden="true">
      <defs>
        <clipPath id="hz-env">
          <path d={ENVELOPE} />
        </clipPath>
      </defs>
      <g clipPath="url(#hz-env)">
        <rect x="0" y="0" width="62" height="64" fill="#f4efe6" />
        <rect x="8" y="0" width="10" height="64" fill="#d9645a" />
        <rect x="26" y="0" width="10" height="64" fill="#4f9a94" />
        <rect x="44" y="0" width="10" height="64" fill="#d9645a" />
      </g>
      <path d={ENVELOPE} fill="none" stroke="#3a2f28" strokeWidth="1.2" />
      <path d="M27 62 L 25 74 M35 62 L 37 74" stroke="#3a2f28" strokeWidth="1" />
      <rect x="23" y="73" width="16" height="11" rx="2" fill="#8a5a3b" stroke="#3a2f28" strokeWidth="1" />
    </svg>
  );
}

export default function Harmonize() {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [pos, setPos] = useState({ fx: 0.15, fy: 0.3 });
  const [on, setOn] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);
  const grab = useRef({ dx: 0, dy: 0 });

  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // until someone drags it, the balloon drifts slowly across the sky on its own
  useEffect(() => {
    if (touched || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const s = (now - start) / 1000;
      setPos({ fx: 0.5 - 0.38 * Math.cos(s * 0.35), fy: 0.3 + 0.05 * Math.sin(s * 0.9) });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [touched]);

  const { w: W, h: H } = size;
  const x = Math.max(0, Math.min(W - BW, pos.fx * W - BW / 2));
  const y = Math.max(6, Math.min(H * 0.62 - BH, pos.fy * H - BH / 2));
  const t = W ? (x + BW / 2) / W : 0;
  const L = lightAt(t);
  const filter = on
    ? `brightness(${L.b}) sepia(${L.warm}) saturate(${L.sat}) hue-rotate(${L.tint}deg)`
    : "none";

  const onDown = (e: React.PointerEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    grab.current = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(true);
    setTouched(true);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging || !W) return;
    const p = box.current!.getBoundingClientRect();
    setPos({
      fx: (e.clientX - p.left - grab.current.dx + BW / 2) / W,
      fy: (e.clientY - p.top - grab.current.dy + BH / 2) / H,
    });
  };
  const onUp = () => setDragging(false);


  return (
    <div className="art hz" ref={box}>
      <svg className="hz-scene" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="hz-sky" x1="0" x2="1">
            <stop offset="0" stopColor="#a9c7e3" />
            <stop offset="0.38" stopColor="#ecd3a2" />
            <stop offset="0.66" stopColor="#c99aae" />
            <stop offset="1" stopColor="#222b45" />
          </linearGradient>
          <linearGradient id="hz-far" x1="0" x2="1">
            <stop offset="0" stopColor="#9db893" />
            <stop offset="0.38" stopColor="#b3a679" />
            <stop offset="0.66" stopColor="#8a6f80" />
            <stop offset="1" stopColor="#1f2740" />
          </linearGradient>
          <linearGradient id="hz-near" x1="0" x2="1">
            <stop offset="0" stopColor="#7d9c6c" />
            <stop offset="0.38" stopColor="#968756" />
            <stop offset="0.66" stopColor="#6c5363" />
            <stop offset="1" stopColor="#151b2e" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#hz-sky)" />
        <circle cx="150" cy="150" r="20" fill="#f6e3b4" opacity="0.9" />
        <circle cx="356" cy="58" r="11" fill="#e8e6f2" />
        {[[318, 40], [338, 88], [372, 30], [388, 110], [300, 72], [350, 130]].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.3" fill="#e8e6f2" />
        ))}
        <path d="M0 200 C 60 170, 120 190, 180 175 S 300 160, 400 185 L 400 300 L 0 300 Z" fill="url(#hz-far)" />
        <path d="M0 240 C 80 215, 150 235, 230 220 S 340 210, 400 230 L 400 300 L 0 300 Z" fill="url(#hz-near)" />
      </svg>

      {W > 0 && (
        <div
          className={`hz-obj ${dragging ? "dragging" : ""}`}
          style={{ left: x, top: y, filter }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          role="img"
          aria-label="A pasted balloon whose colours adapt to the light of the scene behind it"
        >
          <Balloon />
        </div>
      )}


      <button className="hz-toggle" onClick={() => setOn((v) => !v)} aria-pressed={on} aria-label="Toggle harmonization">
        <span className={!on ? "sel" : ""}>pasted</span>
        <span className={on ? "sel" : ""}>harmonized</span>
      </button>
    </div>
  );
}
