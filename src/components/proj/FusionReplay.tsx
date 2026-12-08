import { useReplay, type Step } from "./useReplay";

/** The FusionFlow Streamlit app: upload, the three status boxes, then a question answered with its page. */
const SESSION = "doc_3f9a1c2e";
const QUESTION = "which quarter had the most sales?";

const STEPS: Step[] = [
  { wait: 900 }, // 0 file uploaded
  { wait: 1100 }, // 1 extracting text
  { wait: 900 }, // 2 chunking
  { wait: 1300 }, // 3 indexing
  { wait: 700 }, // 4 session id + question header
  { type: QUESTION, wait: 400 }, // 5 typing the question
  { wait: 1600 }, // 6 retrieving and answering
  { wait: 4000 }, // 7 answer
];

const STATUS = [
  ["Extracting text...", "✅ Text extracted"],
  ["Chunking...", "✅ Chunking done"],
  ["Indexing (embedding + storing)...", `✅ Embedded in session: ${SESSION}`],
];

export default function FusionReplay() {
  const { ref, i, c } = useReplay(STEPS);

  return (
    <div className="rp" ref={ref} aria-label="FusionFlow answering a question about a PDF, citing the page">
      <div className="rp-app">
        <div className="rp-url">localhost:8501</div>
        <div className="rp-app-body">
          <div className="st-h1">FusionFlow — Multi-Modal RAG</div>
          <div className="st-label">Upload a PDF</div>
          <div className="st-file">
            <span className="st-pdf">PDF</span>
            quarterly_report.pdf
            <span className="st-size">2.1MB</span>
          </div>

          {STATUS.map(([busy, ok], n) =>
            i >= n + 1 ? (
              <div key={n} className={`st-box ${i > n + 1 ? "st-ok" : "st-info"}`}>
                {i > n + 1 ? ok : busy}
              </div>
            ) : null,
          )}

          {i >= 4 && (
            <>
              <div className="st-h3">Session ID</div>
              <div className="st-code">{SESSION}</div>
              <hr className="st-hr" />
              <div className="st-h3">Ask a question based on the uploaded PDF</div>
              <div className="st-label">Your question</div>
              <div className="st-input">
                {i === 5 ? QUESTION.slice(0, c) : i > 5 ? QUESTION : ""}
                {i === 5 && <span className="rp-caret dark" />}
              </div>
            </>
          )}

          {i === 6 && (
            <div className="st-spin">
              <span className="st-wheel" /> Retrieving and answering...
            </div>
          )}

          {i >= 7 && (
            <>
              <div className="st-box st-ok">Answer:</div>
              <div className="st-answer">
                Q3 had the most sales, ahead of Q2. The figures come from the quarterly sales table.{" "}
                <span className="st-cite">report.pdf · page 4</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
