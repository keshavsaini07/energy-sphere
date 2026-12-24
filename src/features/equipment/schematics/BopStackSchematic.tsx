import { Callout } from "./shared";

export function BopStackSchematic() {
  return (
    <svg viewBox="0 0 640 470" role="img" aria-labelledby="bop-title" className="h-auto w-full">
      <title id="bop-title">Blowout preventer stack: annular preventer, blind-shear rams and two pipe rams above the wellhead, with choke and kill lines</title>
      {/* Riser connector */}
      <rect x={170} y={20} width={60} height={40} rx={6} fill="#cbd5e1" stroke="#475569" />
      {/* Annular */}
      <rect x={130} y={70} width={140} height={80} rx={40} fill="#f59e0b" stroke="#92400e" strokeWidth={2} />
      {/* Blind shear rams */}
      <rect x={110} y={165} width={180} height={50} rx={6} fill="#ef4444" stroke="#7f1d1d" strokeWidth={2} />
      <rect x={114} y={178} width={70} height={24} fill="#fecaca" />
      <rect x={216} y={178} width={70} height={24} fill="#fecaca" />
      {/* Upper pipe rams */}
      <rect x={110} y={230} width={180} height={50} rx={6} fill="#0284c7" stroke="#0c4a6e" strokeWidth={2} />
      <rect x={114} y={243} width={72} height={24} fill="#bae6fd" />
      <rect x={214} y={243} width={72} height={24} fill="#bae6fd" />
      {/* Lower pipe rams */}
      <rect x={110} y={295} width={180} height={50} rx={6} fill="#0284c7" stroke="#0c4a6e" strokeWidth={2} />
      <rect x={114} y={308} width={72} height={24} fill="#bae6fd" />
      <rect x={214} y={308} width={72} height={24} fill="#bae6fd" />
      {/* Wellhead connector */}
      <rect x={140} y={360} width={120} height={40} rx={4} fill="#64748b" stroke="#1e293b" />
      {/* Ground / seabed */}
      <line x1={20} y1={410} x2={420} y2={410} stroke="#78350f" strokeWidth={3} />
      <rect x={20} y={410} width={400} height={50} fill="#fde68a" opacity={0.5} />
      {/* Casing below */}
      <rect x={176} y={400} width={48} height={60} fill="none" stroke="#1e293b" strokeWidth={2} />
      {/* Drill pipe through the bore */}
      <rect x={194} y={8} width={12} height={452} fill="#334155" />
      {/* Kill line (left) */}
      <path d="M110 320 H60 V420" fill="none" stroke="#16a34a" strokeWidth={4} />
      <path d="M78 312 l10 8 l-10 8 z M98 312 l-10 8 l10 8 z" fill="#16a34a" />
      <text x={30} y={440} fontSize={12} fontWeight={600} className="fill-green-700">Kill line</text>
      {/* Choke line (right) */}
      <path d="M290 255 H340 V430" fill="none" stroke="#9333ea" strokeWidth={4} />
      <path d="M308 247 l10 8 l-10 8 z M328 247 l-10 8 l10 8 z" fill="#9333ea" />
      <text x={350} y={440} fontSize={12} fontWeight={600} className="fill-purple-700">Choke line</text>

      <Callout x={440} y={45} toX={230} toY={40} title="Riser connector" detail="Links stack to the rig" />
      <Callout x={440} y={110} toX={270} toY={110} title="Annular preventer" detail="Seals around any pipe size" />
      <Callout x={440} y={190} toX={290} toY={190} title="Blind-shear rams" detail="Cut pipe and seal the bore" />
      <Callout x={440} y={258} toX={290} toY={240} title="Upper pipe rams" detail="Seal around the drill pipe" />
      <Callout x={440} y={322} toX={290} toY={320} title="Lower pipe rams" detail="Back-up pipe seal" />
      <Callout x={440} y={382} toX={260} toY={380} title="Wellhead connector" detail="Latches to the wellhead" />
    </svg>
  );
}
