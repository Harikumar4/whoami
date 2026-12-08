import { useEffect, useRef, useState } from "react";
import { profile, trace } from "../data";
import ThemeToggle from "./ThemeToggle";

/** First screen: the page answers "who is harikumar?" the way an agent run would. */
export default function Hero() {
  const [shown, setShown] = useState(0);
  const [run, setRun] = useState(1);
  const timer = useRef<number | undefined>(undefined);
  const done = shown >= trace.length;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(trace.length);
      return;
    }
    setShown(0);
    let i = 0;
    const next = () => {
      i += 1;
      setShown(i);
      if (i < trace.length) timer.current = window.setTimeout(next, trace[i - 1].delay);
    };
    timer.current = window.setTimeout(next, 400);
    return () => window.clearTimeout(timer.current);
  }, [run]);

  return (
    <header className="frame" id="top">
      <div className="notch" aria-hidden="true">
        <span>
          ~/hari<i className="cursor" />
        </span>
      </div>
      <nav className="fnav fnav-l" aria-label="Sections">
        <a href="#experience">experience</a>
        <a href="#areas">focus</a>
        <a href="#projects">projects</a>
        <a href="#contact">contact</a>
      </nav>
      <div className="fnav fnav-r">
        <a className="pill" href={profile.resume} target="_blank" rel="noreferrer">
          resume ↓
        </a>
        <ThemeToggle />
      </div>

      <div className="hero">
        <div className="hero-copy">
          <h1 className={`hero-title serif ${done ? "in" : ""}`}>
            I build agents that <em>remember</em> and models that <em>see</em>.
          </h1>
          <p className={`hero-sub ${done ? "in" : ""}`}>
            I'm Harikumar, an AI engineer and final-year Computer Science student at VIT Chennai.
          </p>
        </div>

        <div className="trace" role="log" aria-label="Agent trace">
          <div className="trace-hd">
            <span>agent · run #{run}</span>
            <span>{done ? "done · 3 tool calls" : "running…"}</span>
          </div>
          {trace.slice(0, shown).map((l, i) => (
            <div key={`${run}-${i}`} className="trace-line">
              {l.kind === "q" && <span className="t-q">› {l.text}</span>}
              {l.kind === "tool" && (
                <>
                  <span className="t-mut">{"  "}↳ tool</span> {l.text}
                </>
              )}
              {l.kind === "ok" && (
                <>
                  <span className="t-ok">{"    "}✓</span> {l.text}
                </>
              )}
              {l.kind === "done" && <span className="t-done">› {l.text}</span>}
            </div>
          ))}
          {done && (
            <button className="replay" onClick={() => setRun((r) => r + 1)}>
              ↻ run again
            </button>
          )}
        </div>
      </div>
      <a className="scroll-hint" href="#about">
        scroll ↓
      </a>
    </header>
  );
}
