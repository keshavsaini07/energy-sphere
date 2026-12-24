const layers = [
  { name: "Community emergency response", color: "#e2e8f0", text: "#1e293b" },
  { name: "Plant emergency response", color: "#cbd5e1", text: "#1e293b" },
  { name: "Physical protection — dikes, blast walls, fireproofing", color: "#bbf7d0", text: "#14532d" },
  { name: "Relief devices — pressure-safety valves, rupture discs", color: "#86efac", text: "#14532d" },
  { name: "Safety instrumented system (automatic trips)", color: "#93c5fd", text: "#1e3a8a" },
  { name: "Critical alarms & operator response", color: "#60a5fa", text: "#172554" },
  { name: "Basic process control system", color: "#fcd34d", text: "#78350f" },
  { name: "Inherently safer process design", color: "#f59e0b", text: "#451a03" },
];

const STEP = 26;

export function LayersOfProtectionDiagram() {
  const W = 760;
  const H = 470;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="lopa-title" className="h-auto w-full">
      <title id="lopa-title">Layers of protection, from the process at the centre outward: inherent design, basic control, alarms, safety instrumented system, relief devices, physical protection, plant and community emergency response</title>
      {layers.map((l, i) => {
        const inset = i * STEP;
        return (
          <g key={l.name}>
            <rect x={inset} y={inset} width={W - inset * 2} height={H - inset * 2} rx={28} fill={l.color} stroke="#fff" strokeWidth={2} />
            <text x={W / 2} y={inset + 18} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={l.text}>{l.name}</text>
          </g>
        );
      })}
      <rect x={layers.length * STEP} y={layers.length * STEP} width={W - layers.length * STEP * 2} height={H - layers.length * STEP * 2} rx={20} fill="#1e293b" />
      <text x={W / 2} y={H / 2 - 4} textAnchor="middle" fontSize={18} fontWeight={700} fill="#fff">PROCESS</text>
      <text x={W / 2} y={H / 2 + 18} textAnchor="middle" fontSize={12} fill="#cbd5e1">hydrocarbons, pressure, heat</text>
    </svg>
  );
}
