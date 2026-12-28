"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const hubLinks = [
  { href: "/academy", label: "Value Chain Academy", hint: "How the industry works" },
  { href: "/equipment", label: "Equipment Encyclopedia", hint: "Assets & their role" },
  { href: "/safety", label: "Safety", hint: "Process safety & barriers" },
  { href: "/transition", label: "Energy Transition", hint: "Emissions & low-carbon" },
  { href: "/videos", label: "Videos", hint: "See it in motion" },
  { href: "/stories", label: "People & Stories", hint: "Who uses it" },
  { href: "/business", label: "Business Impact", hint: "Value & calculators" },
];

/** Cross-links the knowledge and impact areas. Drop it on any knowledge page. */
export function KnowledgeHubNav() {
  const pathname = usePathname() ?? "";
  return (
    <nav aria-label="Knowledge hub" className="border-b border-slate-200 bg-white">
      <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
        {hubLinks.map((l) => {
          const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
          return (
            <li key={l.href} className="shrink-0">
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`block rounded-lg px-3 py-2 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  active
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span className="font-semibold">{l.label}</span>
                <span className={`ml-2 hidden text-xs md:inline ${active ? "text-slate-300" : "text-slate-500"}`}>
                  {l.hint}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
