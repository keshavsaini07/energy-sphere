import { ArrowDefs, Callout } from "./shared";

function Impeller({ cx, cy }: { cx: number; cy: number }) {
  const blades = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g>
      <circle cx={cx} cy={cy} r={26} fill="#e0f2fe" stroke="#0369a1" strokeWidth={2} />
      {blades.map((a) => (
        <line
          key={a}
          x1={cx}
          y1={cy}
          x2={cx + 24 * Math.cos((a * Math.PI) / 180)}
          y2={cy + 24 * Math.sin((a * Math.PI) / 180)}
          stroke="#0369a1"
          strokeWidth={2}
        />
      ))}
      <circle cx={cx} cy={cy} r={5} fill="#0f172a" />
    </g>
  );
}

export function CentrifugalCompressorSchematic() {
  return (
    <svg viewBox="-50 0 800 345" role="img" aria-labelledby="comp-title" className="h-auto w-full">
      <title id="comp-title">Centrifugal compressor train: suction scrubber, multistage compressor driven by a gas turbine or motor, aftercooler and anti-surge recycle loop</title>
      <ArrowDefs id="comp-arrow" />
      {/* Gas in */}
      <line x1={-45} y1={150} x2={40} y2={150} stroke="#334155" strokeWidth={3} markerEnd="url(#comp-arrow)" />
      <text x={-45} y={140} fontSize={12} fontWeight={600} className="fill-slate-800">Gas in</text>
      {/* Suction scrubber */}
      <rect x={40} y={90} width={60} height={140} rx={30} fill="#f1f5f9" stroke="#334155" strokeWidth={2} />
      <path d="M70 90 V60 H170 V150 H200" fill="none" stroke="#334155" strokeWidth={3} markerEnd="url(#comp-arrow)" />
      {/* Compressor casing */}
      <rect x={200} y={95} width={210} height={110} rx={20} fill="#f0f9ff" stroke="#0c4a6e" strokeWidth={2} />
      <Impeller cx={250} cy={150} />
      <Impeller cx={305} cy={150} />
      <Impeller cx={360} cy={150} />
      {/* Shaft */}
      <line x1={410} y1={150} x2={470} y2={150} stroke="#0f172a" strokeWidth={6} />
      {/* Driver */}
      <rect x={470} y={105} width={170} height={90} rx={8} fill="#334155" />
      <text x={555} y={146} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff">Gas turbine</text>
      <text x={555} y={164} textAnchor="middle" fontSize={12} fill="#cbd5e1">or electric motor</text>
      {/* Discharge to aftercooler */}
      <path d="M380 95 V45 H520" fill="none" stroke="#dc2626" strokeWidth={3} markerEnd="url(#comp-arrow)" />
      <rect x={520} y={25} width={100} height={40} rx={6} fill="#fee2e2" stroke="#991b1b" />
      <text x={570} y={50} textAnchor="middle" fontSize={12} fontWeight={600} className="fill-red-900">Aftercooler</text>
      <line x1={620} y1={45} x2={735} y2={45} stroke="#334155" strokeWidth={3} markerEnd="url(#comp-arrow)" />
      <text x={660} y={35} fontSize={12} fontWeight={600} className="fill-slate-800">To pipeline</text>
      {/* Anti-surge recycle */}
      <path d="M665 45 V275 H70 V235" fill="none" stroke="#7c3aed" strokeWidth={2.5} strokeDasharray="7 4" markerEnd="url(#comp-arrow)" />
      <path d="M350 265 l20 10 l-20 10 z M390 265 l-20 10 l20 10 z" fill="#7c3aed" />
      <text x={370} y={305} textAnchor="middle" fontSize={12} fontWeight={600} className="fill-violet-700">Anti-surge valve (recycle loop)</text>

      <Callout x={110} y={315} toX={70} toY={225} title="Suction scrubber" detail="Removes liquid droplets" />
      <Callout x={200} y={20} toX={250} toY={124} title="Impeller stages" detail="Velocity → pressure" />
      <Callout x={455} y={238} toX={440} toY={152} title="Shaft & dry gas seals" detail="Stop gas leaking along shaft" anchor="end" />
    </svg>
  );
}
