/**
 * Visually hidden until focused. Place as the FIRST element inside <body> in
 * src/app/layout.tsx. Targets id="main-content" on each page's <main>.
 */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-amber-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-slate-950 focus:shadow-lg"
    >
      Skip to main content
    </a>
  );
}
