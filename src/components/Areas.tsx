import { useState } from "react";
import { areas } from "../data";

// node layout around the centre (x, y, width)
const layout: Record<string, [number, number, number]> = {
  mcp: [300, 80, 120],
  agents: [500, 260, 128],
  ml: [300, 440, 160],
  cv: [100, 260, 168],
};

/** The graph from the GitHub profile, made clickable. */
export default function Areas() {
  const [sel, setSel] = useState<string | null>(null);
  const a = areas.find((x) => x.key === sel);

  return (
    <section className="sec" id="areas">
      <div className="areas">
        <svg viewBox="0 0 600 520" className="graph reveal" role="group" aria-label="Areas of work">
          {areas.map((ar) => {
            const [x, y] = layout[ar.key];
            return (
              <line
                key={`e-${ar.key}`}
                className={`edge ${sel === ar.key ? "act" : ""}`}
                style={{ ["--c" as string]: ar.colour }}
                x1="300"
                y1="260"
                x2={x}
                y2={y}
              />
            );
          })}
          <circle cx="300" cy="260" r="50" className="core" />
          <text x="300" y="267" textAnchor="middle" fontSize="20" className="core-t">
            me
          </text>
          {areas.map((ar) => {
            const [x, y, w] = layout[ar.key];
            return (
              <g
                key={ar.key}
                className={`node ${sel === ar.key ? "act" : ""}`}
                style={{ ["--c" as string]: ar.colour }}
                onClick={() => setSel(ar.key)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSel(ar.key)}
                tabIndex={0}
                role="button"
                aria-pressed={sel === ar.key}
              >
                <rect x={x - w / 2} y={y - 25} width={w} height="50" rx="25" />
                <text x={x} y={y + 5} textAnchor="middle" fontSize="15">
                  {ar.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="areas-panel">
          <div className="label reveal">// what I work on</div>
          <h2 className="serif big left reveal">
            Four threads, <em>one centre.</em>
          </h2>
          <div className="info reveal" style={{ ["--c" as string]: a?.colour ?? "var(--ink)" }} aria-live="polite">
            {a ? (
              <>
                <h3 className="serif">{a.title}</h3>
                <p>{a.text}</p>
                <ul>
                  {a.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <h3 className="serif">Pick a thread</h3>
                <p>Each node is a direction in my work. Click one to see where it shows up.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
