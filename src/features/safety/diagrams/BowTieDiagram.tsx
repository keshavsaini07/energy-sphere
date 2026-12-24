const threats = ["Corrosion / erosion", "Overpressure", "Maintenance error", "Dropped objects"];
const preventive = ["Inspection & integrity programme", "Relief valves & high-pressure trips", "Permit-to-work & isolation", "Lifting plans & protection"];
const consequences = ["Fire", "Explosion", "Toxic gas exposure", "Environmental spill"];
const mitigative = ["Gas detection & emergency shutdown", "Fire & blast protection, deluge", "Escape & emergency response", "Bunds, drains & spill response"];

const W = 1000;
const ROW_Y = [70, 160, 250, 340];
const CX = W / 2;
const CY = 205;

export function BowTieDiagram() {
  return (
    <svg viewBox={`0 0 ${W} 430`} role="img" aria-labelledby="bowtie-title" className="h-auto w-full">
      <title id="bowtie-title">
        Bow-tie diagram: threats on the left pass through preventive barriers to a central top event, loss of containment, which can lead through mitigative barriers to consequences on the right
      </title>
      {/* Connector lines */}
      {ROW_Y.map((y) => (
        <g key={`l-${y}`} stroke="#cbd5e1" strokeWidth={2} fill="none">
          <path d={`M170 ${y} C 330 ${y}, 360 ${CY}, ${CX - 70} ${CY}`} />
          <path d={`M${W - 170} ${y} C ${W - 330} ${y}, ${W - 360} ${CY}, ${CX + 70} ${CY}`} />
        </g>
      ))}
      {/* Threats */}
      {threats.map((t, i) => (
        <g key={t}>
          <rect x={10} y={ROW_Y[i] - 22} width={160} height={44} rx={8} fill="#fef3c7" stroke="#d97706" />
          <text x={90} y={ROW_Y[i] + 4} textAnchor="middle" fontSize={12} fontWeight={600} className="fill-amber-900">{t}</text>
        </g>
      ))}
      {/* Preventive barriers */}
      {preventive.map((b, i) => {
        const y = ROW_Y[i] + (CY - ROW_Y[i]) * 0.35;
        return (
          <g key={b}>
            <rect x={226} y={y - 22} width={12} height={44} rx={2} fill="#2563eb" />
            <text x={244} y={y - 26} fontSize={10.5} className="fill-blue-800">{b}</text>
          </g>
        );
      })}
      {/* Hazard + top event */}
      <rect x={CX - 140} y={14} width={280} height={34} rx={6} fill="#1e293b" />
      <text x={CX} y={36} textAnchor="middle" fontSize={12} fontWeight={600} fill="#fff">Hazard: hydrocarbons under pressure</text>
      <line x1={CX} y1={48} x2={CX} y2={CY - 70} stroke="#1e293b" strokeWidth={2} />
      <circle cx={CX} cy={CY} r={70} fill="#dc2626" />
      <text x={CX} y={CY - 6} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fff">TOP EVENT</text>
      <text x={CX} y={CY + 14} textAnchor="middle" fontSize={12} fill="#fee2e2">Loss of containment</text>
      {/* Mitigative barriers */}
      {mitigative.map((b, i) => {
        const y = ROW_Y[i] + (CY - ROW_Y[i]) * 0.35;
        return (
          <g key={b}>
            <rect x={W - 238} y={y - 22} width={12} height={44} rx={2} fill="#059669" />
            <text x={W - 244} y={y - 26} textAnchor="end" fontSize={10.5} className="fill-emerald-800">{b}</text>
          </g>
        );
      })}
      {/* Consequences */}
      {consequences.map((c, i) => (
        <g key={c}>
          <rect x={W - 170} y={ROW_Y[i] - 22} width={160} height={44} rx={8} fill="#fee2e2" stroke="#dc2626" />
          <text x={W - 90} y={ROW_Y[i] + 4} textAnchor="middle" fontSize={12} fontWeight={600} className="fill-red-900">{c}</text>
        </g>
      ))}
      {/* Legend */}
      <g fontSize={12}>
        <text x={90} y={410} textAnchor="middle" fontWeight={700} className="fill-amber-800">THREATS</text>
        <rect x={250} y={400} width={12} height={12} fill="#2563eb" />
        <text x={268} y={410} className="fill-slate-700">Preventive barriers (stop the event)</text>
        <rect x={600} y={400} width={12} height={12} fill="#059669" />
        <text x={618} y={410} className="fill-slate-700">Mitigative barriers (limit the harm)</text>
        <text x={W - 90} y={410} textAnchor="middle" fontWeight={700} className="fill-red-800">CONSEQUENCES</text>
      </g>
    </svg>
  );
}
