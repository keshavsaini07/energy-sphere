/** Small SVG helpers shared by schematics. */
export function ArrowDefs({ id, color = "#334155" }: { id: string; color?: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill={color} />
      </marker>
    </defs>
  );
}

interface CalloutProps {
  x: number;
  y: number;
  /** Point on the equipment the leader line touches. */
  toX: number;
  toY: number;
  title: string;
  detail?: string;
  anchor?: "start" | "end";
}

export function Callout({ x, y, toX, toY, title, detail, anchor = "start" }: CalloutProps) {
  return (
    <g>
      <line x1={toX} y1={toY} x2={x} y2={y - 4} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />
      <circle cx={toX} cy={toY} r={3} fill="#0f172a" />
      <text x={x} y={y} textAnchor={anchor} className="fill-slate-900" fontSize={13} fontWeight={600}>
        {title}
      </text>
      {detail ? (
        <text x={x} y={y + 16} textAnchor={anchor} className="fill-slate-500" fontSize={11}>
          {detail}
        </text>
      ) : null}
    </g>
  );
}
