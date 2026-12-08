import { useCallback, useEffect, useRef, useState } from "react";
import { jobs } from "../data";
import { useMode } from "./useMode";

/** Darken (f < 1) or lighten (f > 1) a hex colour. */
function shade(hex: string, f: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.min(255, Math.round(v * f)));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

const CARD_W = 200;
const CARD_H = 124;

/**
 * Experience as image harmonization: each band is a job, and the "me" card takes on the colour of
 * whichever band it is dropped on. Dragging works with mouse and touch; clicking a band also moves it.
 */
export default function Experience() {
  const mode = useMode();
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(0);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const grab = useRef({ dx: 0, dy: 0 });

  const bandCentre = useCallback((i: number) => {
    const el = panel.current;
    if (!el) return { x: 0, y: 0 };
    const w = el.clientWidth / jobs.length;
    return { x: w * i + w / 2 - CARD_W / 2, y: el.clientHeight * 0.58 - CARD_H / 2 };
  }, []);

  const moveTo = useCallback(
    (i: number) => {
      setActive(i);
      setHover(i);
      setPos(bandCentre(i));
    },
    [bandCentre],
  );

  // place the card on first render and keep it snapped when the window resizes
  useEffect(() => {
    const place = () => setPos(bandCentre(active));
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active, bandCentre]);

  const indexAt = (x: number) => {
    const el = panel.current!;
    const i = Math.floor((x + CARD_W / 2) / (el.clientWidth / jobs.length));
    return Math.max(0, Math.min(jobs.length - 1, i));
  };

  const onDown = (e: React.PointerEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    grab.current = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging || !panel.current) return;
    const p = panel.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(p.width - CARD_W, e.clientX - p.left - grab.current.dx));
    const y = Math.max(60, Math.min(p.height - CARD_H - 10, e.clientY - p.top - grab.current.dy));
    setPos({ x, y });
    setHover(indexAt(x));
  };
  const onUp = () => {
    if (!dragging) return;
    setDragging(false);
    moveTo(hover);
  };

  const colourOf = (i: number) => (mode === "dark" ? jobs[i].dark : jobs[i].light);
  const cardColour = shade(colourOf(dragging ? hover : active), mode === "dark" ? 1.55 : 0.78);
  const job = jobs[active];

  return (
    <section className="sec" id="experience">
      <div className="center">
        <div className="label reveal">// experience</div>
        <h2 className="serif big reveal">
          Where I've <em>fit in</em>
        </h2>
        <p className="lede reveal">
          Drag the card onto a band, or tap one. It adapts to its surroundings, which is what image harmonization,
          my research at Samsung, does.
        </p>
      </div>

      <div className="harm reveal" ref={panel}>
        {jobs.map((j, i) => (
          <button
            key={j.company}
            className={`band ${i === active ? "is-active" : ""}`}
            style={{ background: colourOf(i) }}
            onClick={() => moveTo(i)}
            aria-pressed={i === active}
          >
            <span className="band-name serif">{j.short}</span>
            <span className="band-date">{j.dates}</span>
          </button>
        ))}
        {pos && (
          <div
            className={`me-card ${dragging ? "dragging" : ""}`}
            style={{ left: pos.x, top: pos.y, width: CARD_W, height: CARD_H, background: cardColour }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            role="img"
            aria-label="Draggable card"
          >
            <span className="serif">me</span>
            <small>{dragging ? jobs[hover].short : "drag me"}</small>
          </div>
        )}
      </div>

      <div className="job reveal" style={{ ["--c" as string]: shade(colourOf(active), mode === "dark" ? 1.6 : 0.7) }}>
        <div className="job-head">
          <div>
            <h3 className="serif">{job.role}</h3>
            <div className="job-co">{job.company}</div>
          </div>
          <div className="job-meta">
            {job.dates}
            {job.where && (
              <>
                <br />
                {job.where}
              </>
            )}
          </div>
        </div>
        {job.points.length > 0 && (
          <ul>
            {job.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
