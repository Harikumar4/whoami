import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "../data";

const DURATION = 7000;

function Mock({ p }: { p: Project }) {
  if (p.mock === "terminal")
    return (
      <div className="device">
        <div className="chrome">
          <i />
          <i />
          <i />
          <b>python main.py "Personal Finance for Students"</b>
        </div>
        <div className="term">
          <div><span className="ok">✓ research</span>   crawled and embedded sources</div>
          <div><span className="ok">✓ outline</span>    5 chapters planned</div>
          <div><span className="q">? review</span>     approve this outline? (y/n) <b>y</b></div>
          <div><span className="ok">✓ writer</span>     chapters grounded in research</div>
          <div><span className="ok">✓ proofread</span>  grammar, clarity, flow</div>
          <div className="dim">→ books/Personal Finance for Students.docx</div>
        </div>
      </div>
    );
  if (p.mock === "rag")
    return (
      <div className="device">
        <div className="chrome">
          <i />
          <i />
          <i />
          <b>localhost:8501</b>
        </div>
        <div className="app">
          <div className="up">📄 annual-report.pdf · indexed</div>
          <div className="qq">What drove the change in revenue this quarter?</div>
          <div className="ans">
            Mostly the new subscription tier <b>(p. 4)</b>; the chart on <b>p. 7</b> shows the shift in mix.
          </div>
          <div className="src">sources · p.4 text · p.7 image caption · p.9 table</div>
        </div>
      </div>
    );
  return (
    <div className="device">
      <div className="chrome">
        <i />
        <i />
        <i />
        <b>content + style → output</b>
      </div>
      <div className="nst">
        <div className="nst-img nst-content"><span>content</span></div>
        <span className="nst-op">+</span>
        <div className="nst-img nst-style"><span>style</span></div>
        <span className="nst-op">=</span>
        <div className="nst-img nst-out"><span>output</span></div>
      </div>
    </div>
  );
}

/** Full-width project panels that cycle on their own, with a segmented progress bar and pause. */
export default function Projects() {
  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);

  // only run the timer while the panel is on screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible) return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      if (elapsed.current >= DURATION) {
        elapsed.current = 0;
        setIdx((i) => (i + 1) % projects.length);
      }
      setProgress(elapsed.current / DURATION);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, visible]);

  const go = (i: number) => {
    elapsed.current = 0;
    setProgress(0);
    setIdx(i);
  };

  return (
    <section className="sec" id="projects">
      <div className="center">
        <div className="label reveal">// projects</div>
        <h2 className="serif big reveal">
          Things I've <em>built</em>
        </h2>
      </div>

      <div className="show reveal" ref={box}>
        {projects.map((p, i) => (
          <div key={p.name} className={`scene ${i === idx ? "on" : ""}`} aria-hidden={i !== idx}>
            <div className="scene-bg" style={{ background: `linear-gradient(160deg, ${p.scene[0]}, ${p.scene[1]} 55%, ${p.scene[2]})` }} />
            <div className="blob" style={{ background: p.blob }} />
            <div className="corner corner-l">
              <span>Type /</span>
              {p.type}
            </div>
            <div className="corner corner-r">
              <span>Stack /</span>
              {p.stack}
            </div>
            <Mock p={p} />
            <div className="caption">
              <h3 className="serif">{p.name}</h3>
              <p>{p.blurb}</p>
              <a className="code-link" href={p.repo} target="_blank" rel="noreferrer" tabIndex={i === idx ? 0 : -1}>
                view code ↗
              </a>
            </div>
          </div>
        ))}
        <div className="controls">
          <button className="play" onClick={() => setPaused((v) => !v)} aria-label={paused ? "Play" : "Pause"}>
            {paused ? "▶" : "❚❚"}
          </button>
          <div className="track">
            {projects.map((p, i) => (
              <button key={p.name} className="seg" onClick={() => go(i)} aria-label={`Show ${p.name}`}>
                <b style={{ width: i < idx ? "100%" : i === idx ? `${progress * 100}%` : "0%" }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
