import type { Persona, Release } from "@/types/impact";

const releases: { id: Release; label: string; blurb: string; style: string }[] = [
  { id: "MVP", label: "MVP", blurb: "Prove value with core visibility", style: "border-emerald-300 bg-emerald-50" },
  { id: "P1", label: "P1", blurb: "Predict and prevent", style: "border-sky-300 bg-sky-50" },
  { id: "P2", label: "P2", blurb: "Optimise and decide", style: "border-violet-300 bg-violet-50" },
];

/** Story map: personas as columns, releases as rows. */
export function StoryMap({ personas }: { personas: Persona[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white" tabIndex={0} aria-label="Story map, scrollable">
      <table className="w-full min-w-[960px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-slate-100">
            <th scope="col" className="w-40 px-4 py-3 font-semibold text-slate-700">Release</th>
            {personas.map((p) => (
              <th key={p.id} scope="col" className="px-3 py-3 font-semibold text-slate-700">
                {p.name}
                <span className="block text-xs font-normal text-slate-500">{p.role}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {releases.map((r) => (
            <tr key={r.id} className="border-t border-slate-100 align-top">
              <th scope="row" className="px-4 py-4">
                <span className="text-base font-bold text-slate-900">{r.label}</span>
                <span className="block text-xs font-normal text-slate-500">{r.blurb}</span>
              </th>
              {personas.map((p) => {
                const items = p.stories.filter((s) => s.release === r.id);
                return (
                  <td key={p.id} className="px-3 py-4">
                    <ul className="space-y-2">
                      {items.map((s) => (
                        <li key={s.id} className={`rounded-lg border px-3 py-2 ${r.style}`}>
                          <span className="block font-mono text-[11px] font-bold text-slate-500">{s.id}</span>
                          <span className="text-xs font-medium text-slate-800">{s.title}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
