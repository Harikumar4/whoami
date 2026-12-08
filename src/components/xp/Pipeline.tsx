/**
 * Event-driven notifications: events go onto a queue, a background worker picks them up and
 * delivers each one as a push notification or a WhatsApp message.
 */
const IN = "M 78 150 L 150 150";
const MID = "M 270 150 L 316 150";
const PUSH = "M 356 150 C 372 150, 372 82, 386 82";
const WA = "M 356 150 C 372 150, 372 218, 386 218";
const DUR = 3.6;

function Dot({ path, begin, alt }: { path: string; begin: number; alt?: boolean }) {
  return (
    <circle r="5" className={alt ? "pipe-dot alt" : "pipe-dot"} opacity="0">
      <animateMotion dur={`${DUR / 3}s`} begin={`${begin}s`} repeatCount="indefinite" path={path} />
      <animate attributeName="opacity" values="0;1;1;0" dur={`${DUR / 3}s`} begin={`${begin}s`} repeatCount="indefinite" />
    </circle>
  );
}

export default function Pipeline() {
  return (
    <div className="art">
      <svg
        viewBox="0 0 470 300"
        className="art-svg"
        role="img"
        aria-label="Events flow into a Service Bus queue, a worker picks them up and sends push and WhatsApp notifications"
      >
        {[IN, MID, PUSH, WA].map((d) => (
          <path key={d} d={d} className="pipe-line" />
        ))}

        <g className="pipe-node">
          <rect x="14" y="128" width="64" height="44" rx="10" />
          <text x="46" y="155" textAnchor="middle">event</text>
        </g>

        <g className="pipe-node">
          <rect x="150" y="116" width="120" height="68" rx="12" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={164 + i * 24} y="134" width="18" height="22" rx="4" className="pipe-slot" style={{ animationDelay: `${i * 0.3}s` }} />
          ))}
          <text x="210" y="174" textAnchor="middle" className="pipe-small">Service Bus queue</text>
        </g>

        <g className="pipe-node">
          <rect x="316" y="128" width="40" height="44" rx="10" />
          <text x="336" y="155" textAnchor="middle" className="pipe-small">⚙</text>
        </g>
        <text x="336" y="192" textAnchor="middle" className="pipe-small">worker</text>

        <g className="pipe-node out">
          <rect x="386" y="62" width="74" height="40" rx="20" />
          <text x="423" y="87" textAnchor="middle">push</text>
        </g>
        <g className="pipe-node out">
          <rect x="386" y="198" width="74" height="40" rx="20" />
          <text x="423" y="223" textAnchor="middle">WhatsApp</text>
        </g>

        {[0, 1.2, 2.4].map((b) => (
          <Dot key={`in${b}`} path={IN} begin={b} />
        ))}
        {[0.6, 1.8, 3.0].map((b) => (
          <Dot key={`mid${b}`} path={MID} begin={b} />
        ))}
        <Dot path={PUSH} begin={1.0} />
        <Dot path={WA} begin={2.2} alt />
      </svg>
    </div>
  );
}
