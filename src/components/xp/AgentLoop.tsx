/**
 * A generic agent loop: plan → act → observe → reflect, with a pulse travelling round it.
 * Deliberately says nothing about any specific product.
 */
const steps = ["plan", "act", "observe", "reflect"];
const R = 92;
const CX = 210;
const CY = 150;
const DUR = 6;

export default function AgentLoop() {
  const pts = steps.map((_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 2;
    return { x: CX + R * Math.cos(a), y: CY + R * Math.sin(a) };
  });
  const ring = `M ${CX} ${CY - R} A ${R} ${R} 0 1 1 ${CX - 0.01} ${CY - R}`;

  return (
    <div className="art">
      <svg viewBox="0 0 420 300" className="art-svg" role="img" aria-label="An agent loop: plan, act, observe, reflect">
        <path d={ring} className="loop-ring" />
        <circle r="6" className="loop-dot">
          <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={ring} rotate="auto" />
        </circle>
        <circle cx={CX} cy={CY} r="38" className="loop-core" />
        <text x={CX} y={CY + 6} textAnchor="middle" className="loop-core-t serif">
          agent
        </text>
        {pts.map((p, i) => (
          <g key={steps[i]} className="loop-step" style={{ animationDelay: `${(i * DUR) / 4 - 0.2}s` }}>
            <rect x={p.x - 42} y={p.y - 16} width="84" height="32" rx="16" />
            <text x={p.x} y={p.y + 5} textAnchor="middle">
              {steps[i]}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
