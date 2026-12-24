import { ArrowDefs, Callout } from "./shared";

export function SeparatorSchematic() {
  return (
    <svg viewBox="0 0 700 390" role="img" aria-labelledby="sep-title" className="h-auto w-full">
      <title id="sep-title">Horizontal three-phase separator: gas rises to the top, oil floats over a weir and water settles at the bottom</title>
      <ArrowDefs id="sep-arrow" />
      <defs>
        <clipPath id="sep-clip">
          <rect x={70} y={80} width={560} height={180} rx={90} />
        </clipPath>
        <pattern id="sep-mesh" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6 L6 0" stroke="#64748b" strokeWidth={1} />
        </pattern>
      </defs>
      <g clipPath="url(#sep-clip)">
        <rect x={70} y={80} width={560} height={180} fill="#f1f5f9" />
        <rect x={70} y={150} width={440} height={50} fill="#f59e0b" opacity={0.85} />
        <rect x={70} y={200} width={440} height={60} fill="#38bdf8" opacity={0.85} />
        <rect x={516} y={210} width={114} height={50} fill="#f59e0b" opacity={0.85} />
      </g>
      <rect x={70} y={80} width={560} height={180} rx={90} fill="none" stroke="#334155" strokeWidth={3} />
      {/* Weir */}
      <rect x={510} y={165} width={6} height={95} fill="#334155" />
      {/* Inlet diverter */}
      <rect x={112} y={95} width={8} height={70} fill="#334155" />
      {/* Mist extractor */}
      <rect x={550} y={92} width={50} height={30} fill="url(#sep-mesh)" stroke="#334155" />
      {/* Gas bubbles */}
      {[150, 190, 230, 270].map((x, i) => (
        <circle key={x} cx={x} cy={i % 2 ? 125 : 135} r={4} fill="#94a3b8" />
      ))}
      {/* Inlet */}
      <line x1={10} y1={120} x2={108} y2={120} stroke="#334155" strokeWidth={3} markerEnd="url(#sep-arrow)" />
      <text x={10} y={108} fontSize={12} fontWeight={600} className="fill-slate-800">Well fluid in</text>
      {/* Gas out */}
      <line x1={575} y1={92} x2={575} y2={30} stroke="#334155" strokeWidth={3} markerEnd="url(#sep-arrow)" />
      <text x={585} y={40} fontSize={12} fontWeight={600} className="fill-slate-800">Gas out</text>
      {/* Water out */}
      <line x1={330} y1={260} x2={330} y2={320} stroke="#0284c7" strokeWidth={3} markerEnd="url(#sep-arrow)" />
      <text x={340} y={318} fontSize={12} fontWeight={600} className="fill-sky-700">Water out</text>
      {/* Oil out */}
      <line x1={585} y1={258} x2={585} y2={320} stroke="#b45309" strokeWidth={3} markerEnd="url(#sep-arrow)" />
      <text x={595} y={318} fontSize={12} fontWeight={600} className="fill-amber-700">Oil out</text>
      {/* Zone labels */}
      <text x={300} y={118} fontSize={13} fontWeight={700} className="fill-slate-600">GAS</text>
      <text x={300} y={180} fontSize={13} fontWeight={700} className="fill-amber-950">OIL</text>
      <text x={300} y={236} fontSize={13} fontWeight={700} className="fill-sky-950">WATER</text>

      <Callout x={130} y={52} toX={116} toY={96} title="Inlet diverter" detail="Knocks out gas, slows flow" />
      <Callout x={530} y={40} toX={555} toY={95} title="Mist extractor" detail="Catches droplets in gas" anchor="end" />
      <Callout x={500} y={360} toX={513} toY={200} title="Weir" detail="Oil spills over; water held back" anchor="end" />
    </svg>
  );
}
