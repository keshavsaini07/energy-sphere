interface Branch {
  label: string;
  color: string;
  light: string;
  cy: number;
  leaves: { label: string; lever: string; cy: number }[];
}

const branches: Branch[] = [
  {
    label: "Volume", color: "#0369a1", light: "#e0f2fe", cy: 110,
    leaves: [
      { label: "Asset availability", lever: "Predictive maintenance, health scores", cy: 60 },
      { label: "Capacity utilisation", lever: "Advanced process control, debottlenecking", cy: 110 },
      { label: "Reservoir & feed supply", lever: "Well surveillance, supply forecasting", cy: 160 },
    ],
  },
  {
    label: "Unit margin", color: "#7c3aed", light: "#ede9fe", cy: 280,
    leaves: [
      { label: "Product price & mix", lever: "Pricing analytics, yield optimisation", cy: 230 },
      { label: "Feedstock cost", lever: "Crude selection, trading analytics", cy: 280 },
      { label: "Losses & quality giveaway", lever: "Wetstock & measurement analytics", cy: 330 },
    ],
  },
  {
    label: "Operating cost", color: "#b45309", light: "#fef3c7", cy: 450,
    leaves: [
      { label: "Maintenance", lever: "Condition-based maintenance planning", cy: 400 },
      { label: "Energy & fuel", lever: "Energy management, combustion optimisation", cy: 450 },
      { label: "Logistics & labour", lever: "Route optimisation, remote operations", cy: 500 },
    ],
  },
];

const ROOT = { x: 10, cy: 280, w: 150, h: 64 };
const L1 = { x: 210, w: 160, h: 52 };
const L2 = { x: 420, w: 220, h: 40 };
const L3 = { x: 680, w: 310, h: 34 };

export function ValueDriverTree() {
  return (
    <svg viewBox="0 0 1000 570" role="img" aria-labelledby="vdt-title" className="h-auto w-full">
      <title id="vdt-title">
        Value driver tree: economic value depends on volume, unit margin and operating cost. Each splits into operational drivers, and each driver maps to a digital lever. Safety and emissions underpin all drivers.
      </title>
      {/* Root */}
      <rect x={ROOT.x} y={ROOT.cy - ROOT.h / 2} width={ROOT.w} height={ROOT.h} rx={12} fill="#0f172a" />
      <text x={ROOT.x + ROOT.w / 2} y={ROOT.cy - 4} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fff">Economic value</text>
      <text x={ROOT.x + ROOT.w / 2} y={ROOT.cy + 14} textAnchor="middle" fontSize={11} fill="#cbd5e1">(operating profit)</text>

      {branches.map((b) => (
        <g key={b.label}>
          <path d={`M${ROOT.x + ROOT.w} ${ROOT.cy} H185 V${b.cy} H${L1.x}`} fill="none" stroke="#94a3b8" strokeWidth={2} />
          <rect x={L1.x} y={b.cy - L1.h / 2} width={L1.w} height={L1.h} rx={10} fill={b.color} />
          <text x={L1.x + L1.w / 2} y={b.cy + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fff">{b.label}</text>
          {b.leaves.map((l) => (
            <g key={l.label}>
              <path d={`M${L1.x + L1.w} ${b.cy} H395 V${l.cy} H${L2.x}`} fill="none" stroke={b.color} strokeWidth={1.5} opacity={0.6} />
              <rect x={L2.x} y={l.cy - L2.h / 2} width={L2.w} height={L2.h} rx={8} fill={b.light} stroke={b.color} />
              <text x={L2.x + 12} y={l.cy + 4} fontSize={12.5} fontWeight={600} fill="#0f172a">{l.label}</text>
              <line x1={L2.x + L2.w} y1={l.cy} x2={L3.x} y2={l.cy} stroke="#cbd5e1" strokeDasharray="4 3" />
              <rect x={L3.x} y={l.cy - L3.h / 2} width={L3.w} height={L3.h} rx={17} fill="#f8fafc" stroke="#e2e8f0" />
              <circle cx={L3.x + 16} cy={l.cy} r={5} fill="#10b981" />
              <text x={L3.x + 28} y={l.cy + 4} fontSize={11.5} fill="#334155">{l.lever}</text>
            </g>
          ))}
        </g>
      ))}

      {/* Column headers */}
      <text x={L2.x} y={20} fontSize={11} fontWeight={700} fill="#64748b">OPERATIONAL DRIVER</text>
      <text x={L3.x} y={20} fontSize={11} fontWeight={700} fill="#64748b">DIGITAL LEVER</text>

      {/* Licence to operate band */}
      <rect x={10} y={532} width={980} height={30} rx={8} fill="#dc2626" opacity={0.9} />
      <text x={500} y={552} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#fff">
        Safety &amp; emissions performance — the licence to operate that underpins every driver
      </text>
    </svg>
  );
}
