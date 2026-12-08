import { useReplay, type Step } from "./useReplay";

/** A run of `python main.py`, using the messages LexiCrafter's agents print, ending on the written book. */
type Line = Step & { pre?: string; text?: string; cls?: string };

const TITLE = "Money Habits for Students";
const CHAPTERS = [
  "Why Money Habits Matter",
  "Budgeting Basics",
  "Saving Without Struggle",
  "Understanding Credit",
  "Investing Early",
];

const LINES: Line[] = [
  { pre: "$ ", type: "python main.py", wait: 500, cls: "cmd" },
  { pre: "Enter your book title ", type: TITLE, wait: 600 },
  { text: "Running the book creation flow", wait: 500, cls: "dim" },
  { text: "Research Agent running", wait: 500, cls: "agent" },
  { text: "1 Allowed: en.wikipedia.org/wiki/Budget", wait: 250, cls: "dim" },
  { text: "2 Allowed: en.wikipedia.org/wiki/Saving", wait: 250, cls: "dim" },
  { text: "3 Allowed: en.wikipedia.org/wiki/Credit_score", wait: 500, cls: "dim" },
  { text: "Outline agent running", wait: 700, cls: "agent" },
  { text: "Outline Preview:", wait: 250 },
  ...CHAPTERS.map((c, n) => ({ text: `* Chapter ${n + 1}: ${c}`, wait: 180 })),
  { pre: "Do you want to proceed? (y/n): ", type: "y", wait: 500, cls: "ask" },
  { text: "Writer agent working", wait: 500, cls: "agent" },
  ...CHAPTERS.slice(0, 3).map((c, n) => ({ text: `Writing: Chapter ${n + 1}: ${c}`, wait: 420, cls: "dim" })),
  { text: "Proofreader agent working", wait: 500, cls: "agent" },
  { text: "Processing chunk 1/2", wait: 400, cls: "dim" },
  { text: "Processing chunk 2/2", wait: 400, cls: "dim" },
  { text: `saved books/${TITLE}.docx`, wait: 3500, cls: "ok" },
];

export default function LexiReplay() {
  const { ref, i, c } = useReplay(LINES);
  const done = i >= LINES.length - 1;

  return (
    <div className="rp" ref={ref} aria-label="LexiCrafter writing a book from a title">
      <div className="rp-term">
        <div className="rp-bar">~/LexiCrafter</div>
        <div className="rp-body">
          {LINES.slice(0, i + 1).map((l, k) => {
            const typing = k === i && l.type;
            return (
              <div key={k} className={`rp-line ${l.cls ?? ""}`}>
                {l.pre}
                {l.text}
                {l.type && (typing ? l.type.slice(0, c) : l.type)}
                {k === i && <span className="rp-caret" />}
              </div>
            );
          })}
        </div>
      </div>

      <div className={`rp-page${done ? " on" : ""}`}>
        <div className="rp-page-t">{TITLE}</div>
        <div className="rp-page-h">Chapter 1: {CHAPTERS[0]}</div>
        <p>
          Every financial decision you make as a student sets a pattern. Small choices about spending and saving
          add up long before your first salary arrives.
        </p>
        <div className="rp-page-s">Starting Small</div>
        <p>
          <b>Key Term:</b> a habit is a choice you stop having to make.
        </p>
        <p>
          <b>Key Term:</b> a budget is a plan for money before it is spent.
        </p>
      </div>
    </div>
  );
}
