import { jobs, type Job } from "../data";
import { useMode } from "./useMode";
import AgentLoop from "./xp/AgentLoop";
import Harmonize from "./xp/Harmonize";
import Pipeline from "./xp/Pipeline";

const arts: Record<Job["art"], () => React.JSX.Element> = {
  agent: AgentLoop,
  harmonize: Harmonize,
  pipeline: Pipeline,
};

/** Each role on its own row, with a small visual of what that work was about beside it. */
export default function Experience() {
  const mode = useMode();
  return (
    <section className="sec" id="experience">
      <div className="center">
        <div className="label reveal">// experience</div>
        <h2 className="serif big reveal">
          Where I've <em>shipped</em>
        </h2>
      </div>

      <div className="xp">
        {jobs.map((j, i) => {
          const Art = arts[j.art];
          return (
            <article
              key={j.company}
              className={`xp-row reveal ${i % 2 ? "flip" : ""}`}
              style={{ ["--c" as string]: mode === "dark" ? j.dark : j.light }}
            >
              <div className="xp-text">
                <div className="xp-date">
                  {j.dates}
                  {j.where && <> · {j.where}</>}
                </div>
                <h3 className="serif">{j.role}</h3>
                <div className="xp-co">{j.company}</div>
                {j.points.length > 0 && (
                  <ul>
                    {j.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
                {j.art === "harmonize" && <p className="xp-hint">↗ drag the balloon from day to night, or flip to pasted</p>}
              </div>
              <Art />
            </article>
          );
        })}
      </div>
    </section>
  );
}
