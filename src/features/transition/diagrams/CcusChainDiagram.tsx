const steps = [
  { x: 20, title: "1 · Capture", sub: "From flue gas or process gas", color: "#0ea5e9" },
  { x: 230, title: "2 · Compress", sub: "Raise CO₂ to dense phase", color: "#6366f1" },
  { x: 440, title: "3 · Transport", sub: "Pipeline or ship", color: "#8b5cf6" },
  { x: 650, title: "4 · Inject", sub: "Down a dedicated well", color: "#059669" },
];

export function CcusChainDiagram() {
  return (
    <svg viewBox="0 0 860 440" role="img" aria-labelledby="ccus-title" className="h-auto w-full">
      <title id="ccus-title">Carbon capture and storage chain: capture at the source, compression, transport by pipeline or ship, injection down a well into a deep storage formation sealed by caprock</title>
      <defs>
        <marker id="ccus-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#334155" />
        </marker>
      </defs>
      {/* Sky + ground */}
      <rect x={0} y={0} width={860} height={170} fill="#f0f9ff" />
      <rect x={0} y={170} width={860} height={70} fill="#d6d3d1" />
      <rect x={0} y={240} width={860} height={60} fill="#a8a29e" />
      <rect x={0} y={300} width={860} height={34} fill="#57534e" />
      <rect x={0} y={334} width={860} height={70} fill="#fde68a" />
      <rect x={0} y={404} width={860} height={36} fill="#78716c" />
      <text x={12} y={322} fontSize={12} fontWeight={600} fill="#fff">Caprock (impermeable seal)</text>
      <text x={12} y={360} fontSize={12} fontWeight={600} className="fill-amber-900">Storage formation — saline aquifer or depleted oil &amp; gas field</text>
      <text x={12} y={200} fontSize={11} className="fill-stone-700">Surface &amp; shallow layers (often 1 km+ above storage)</text>

      {steps.map((s, i) => (
        <g key={s.title}>
          <rect x={s.x} y={30} width={190} height={90} rx={12} fill={s.color} />
          <text x={s.x + 95} y={66} textAnchor="middle" fontSize={15} fontWeight={700} fill="#fff">{s.title}</text>
          <text x={s.x + 95} y={88} textAnchor="middle" fontSize={11} fill="#f8fafc">{s.sub}</text>
          {i < steps.length - 1 ? (
            <line x1={s.x + 192} y1={75} x2={s.x + 208} y2={75} stroke="#334155" strokeWidth={3} markerEnd="url(#ccus-arrow)" />
          ) : null}
        </g>
      ))}
      {/* Injection well */}
      <rect x={740} y={120} width={12} height={250} fill="#334155" />
      {/* CO2 plume */}
      <ellipse cx={746} cy={360} rx={90} ry={16} fill="#38bdf8" opacity={0.75} />
      <text x={746} y={396} textAnchor="middle" fontSize={11} fontWeight={700} className="fill-sky-950">CO₂ plume</text>
      {/* Monitoring */}
      <text x={730} y={150} textAnchor="end" fontSize={11} fontWeight={600} className="fill-slate-700">Monitoring: pressure, seismic, well integrity</text>
    </svg>
  );
}
