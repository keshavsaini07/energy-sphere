import { Callout } from "./shared";

export function FloatingRoofTankSchematic() {
  return (
    <svg viewBox="-60 0 820 370" role="img" aria-labelledby="tank-title" className="h-auto w-full">
      <title id="tank-title">External floating-roof tank: roof floats on the product with rim seals, roof drain, legs, radar gauge and a surrounding bund</title>
      {/* Bund */}
      <path d="M30 260 V300 H640 V260" fill="none" stroke="#78716c" strokeWidth={4} />
      <rect x={34} y={296} width={602} height={4} fill="#a8a29e" />
      {/* Shell */}
      <rect x={160} y={70} width={340} height={226} fill="#f8fafc" stroke="#334155" strokeWidth={3} />
      {/* Wind girder */}
      <rect x={150} y={82} width={10} height={6} fill="#334155" />
      <rect x={500} y={82} width={10} height={6} fill="#334155" />
      {/* Product */}
      <rect x={162} y={150} width={336} height={144} fill="#fbbf24" opacity={0.75} />
      {/* Floating roof with pontoons */}
      <rect x={170} y={136} width={320} height={14} fill="#64748b" />
      <rect x={170} y={136} width={50} height={14} fill="#475569" />
      <rect x={440} y={136} width={50} height={14} fill="#475569" />
      {/* Rim seals */}
      <rect x={162} y={132} width={8} height={20} fill="#0f172a" />
      <rect x={490} y={132} width={8} height={20} fill="#0f172a" />
      {/* Roof legs */}
      {[210, 290, 370, 450].map((x) => (
        <line key={x} x1={x} y1={150} x2={x} y2={180} stroke="#334155" strokeWidth={2} strokeDasharray="3 2" />
      ))}
      {/* Roof drain */}
      <path d="M330 150 V200 L410 240 L470 280 H560" fill="none" stroke="#2563eb" strokeWidth={2.5} strokeDasharray="6 4" />
      {/* Rolling ladder */}
      <line x1={480} y1={70} x2={400} y2={136} stroke="#334155" strokeWidth={3} />
      {/* Radar gauge */}
      <rect x={200} y={50} width={30} height={20} rx={3} fill="#0ea5e9" stroke="#0c4a6e" />
      <line x1={215} y1={70} x2={215} y2={134} stroke="#0ea5e9" strokeWidth={1.5} strokeDasharray="4 3" />

      <Callout x={150} y={36} toX={208} toY={58} title="Radar level gauge" detail="Inventory & overfill alarms" anchor="end" />
      <Callout x={145} y={122} toX={164} toY={140} title="Rim seal" detail="Traps vapour at roof edge" anchor="end" />
      <Callout x={540} y={40} toX={440} toY={110} title="Rolling ladder" detail="Access to moving roof" />
      <Callout x={540} y={130} toX={330} toY={143} title="Floating roof" detail="No vapour space above product" />
      <Callout x={540} y={225} toX={510} toY={280} title="Roof drain" detail="Removes rainwater" />
      <Callout x={145} y={205} toX={210} toY={176} title="Roof legs" detail="Support roof when empty" anchor="end" />
      <Callout x={0} y={340} toX={60} toY={298} title="Bund (secondary containment)" detail="Holds product if the tank leaks" />
    </svg>
  );
}
