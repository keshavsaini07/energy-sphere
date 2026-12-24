const levels = [
  { name: "Elimination", example: "Remove the hazard — e.g. design out a hydrocarbon inventory", color: "#059669" },
  { name: "Substitution", example: "Use something less hazardous — e.g. a less toxic chemical", color: "#16a34a" },
  { name: "Engineering controls", example: "Isolate people — e.g. guards, ventilation, interlocks", color: "#ca8a04" },
  { name: "Administrative controls", example: "Change how people work — permits, procedures, training", color: "#ea580c" },
  { name: "PPE", example: "Protect the worker — hard hat, FR clothing, gas monitor", color: "#dc2626" },
];

export function HierarchyOfControlsDiagram() {
  const top = 520;
  const bottom = 200;
  const h = 60;
  return (
    <svg viewBox="0 0 1000 370" role="img" aria-labelledby="hoc-title" className="h-auto w-full">
      <title id="hoc-title">Hierarchy of controls, most effective at top: elimination, substitution, engineering controls, administrative controls, personal protective equipment</title>
      {levels.map((l, i) => {
        const wTop = top - ((top - bottom) * i) / levels.length;
        const wBot = top - ((top - bottom) * (i + 1)) / levels.length;
        const y = 34 + i * h;
        const cx = 300;
        const pts = `${cx - wTop / 2},${y} ${cx + wTop / 2},${y} ${cx + wBot / 2},${y + h - 4} ${cx - wBot / 2},${y + h - 4}`;
        return (
          <g key={l.name}>
            <polygon points={pts} fill={l.color} />
            <text x={cx} y={y + 34} textAnchor="middle" fontSize={15} fontWeight={700} fill="#fff">{l.name}</text>
            <line x1={cx + wTop / 2 + 8} y1={y + 28} x2={598} y2={y + 28} stroke="#cbd5e1" strokeDasharray="3 3" />
            <text x={606} y={y + 32} fontSize={12} className="fill-slate-700">{l.example}</text>
          </g>
        );
      })}
      <text x={300} y={22} textAnchor="middle" fontSize={11} fontWeight={700} className="fill-emerald-700">MOST EFFECTIVE</text>
      <text x={300} y={350} textAnchor="middle" fontSize={11} fontWeight={700} className="fill-red-700">LEAST EFFECTIVE</text>
    </svg>
  );
}
