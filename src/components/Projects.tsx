import { projects, type Project } from "../data";
import FusionReplay from "./proj/FusionReplay";
import LexiReplay from "./proj/LexiReplay";
import StyleTransfer from "./proj/StyleTransfer";

const visuals: Partial<Record<Project["art"], () => React.JSX.Element>> = {
  lexi: LexiReplay,
  fusion: FusionReplay,
  nst: StyleTransfer,
};

/** A numbered list: one full-width row per project, real output beside it where there is some. */
export default function Projects() {
  return (
    <section className="sec" id="projects">
      <div className="label reveal">// projects</div>
      <h2 className="serif big plist-h reveal">
        Things I've <em>built</em>
      </h2>

      <ol className="plist">
        {projects.map((p, i) => {
          const Visual = visuals[p.art];
          return (
            <li key={p.name} className={`prow reveal${Visual ? "" : " solo"}`}>
              <span className="prow-n serif">{String(i + 1).padStart(2, "0")}</span>
              <div className="prow-text">
                <a className="prow-name serif" href={p.repo} target="_blank" rel="noreferrer">
                  {p.name} <span className="prow-arrow">↗</span>
                </a>
                <p>{p.blurb}</p>
                <div className="prow-meta">
                  {p.type} · {p.stack.join(" · ")}
                </div>
              </div>
              {Visual && (
                <div className="prow-vis">
                  <Visual />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
