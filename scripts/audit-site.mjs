#!/usr/bin/env node
/**
 * EnergySphere site audit — zero dependencies.
 * Scans src/ and public/ for accessibility, Tailwind, Next.js and performance issues.
 *
 *   node scripts/audit-site.mjs           # human-readable report
 *   node scripts/audit-site.mjs --json    # machine-readable
 *   node scripts/audit-site.mjs --strict  # exit 1 on warnings too
 *
 * Exit code 1 if any "error" is found (or any warning with --strict).
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");
const PUBLIC = join(ROOT, "public");
const args = new Set(process.argv.slice(2));
const findings = [];

function walk(dir, exts) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walk(p, exts));
    else if (exts.some((e) => name.endsWith(e))) out.push(p);
  }
  return out;
}

const rel = (p) => relative(ROOT, p).split(sep).join("/");
const lineOf = (text, index) => text.slice(0, index).split("\n").length;
function add(severity, rule, file, line, message) {
  findings.push({ severity, rule, file: rel(file), line, message });
}

/** Extract JSX opening tags, respecting {braces} and quotes so arrow functions don't end the tag early. */
function* jsxTags(text, names) {
  const re = new RegExp(`<(${names.join("|")})(?=[\\s/>])`, "g");
  let m;
  while ((m = re.exec(text))) {
    let i = m.index + m[0].length, depth = 0, quote = null;
    for (; i < text.length; i++) {
      const c = text[i];
      if (quote) { if (c === quote && text[i - 1] !== "\\") quote = null; continue; }
      if (c === '"' || c === "'" || c === "`") { quote = c; continue; }
      if (c === "{") depth++;
      else if (c === "}") depth--;
      else if (c === ">" && depth === 0) break;
    }
    yield { name: m[1], tag: text.slice(m.index, i + 1), index: m.index };
  }
}
const hasAttr = (tag, attr) => new RegExp(`\\s${attr}(\\s*=|[\\s/>])`).test(tag);

const files = walk(SRC, [".tsx", ".jsx", ".ts", ".js"]);
// Mid shades fail on white (e.g. amber-600 = 3.2:1). Light shades/alpha only matter if the file has no dark surfaces.
const MID_SHADES = /(?<![\w:-])(text-(?:amber|yellow|lime)-(?:500|600)|text-(?:sky|cyan|emerald|green|teal|orange)-500|text-(?:slate|gray|zinc|neutral)-400)\b/g;
const LIGHT_SHADES = /(?<![\w:-])(text-(?:slate|gray|zinc|neutral)-300|text-(?:amber|yellow|emerald|sky)-(?:300|400)|text-white\/(?:[1-5]\d))\b/g;
const DARK_SURFACE = /bg-(?:slate|gray|zinc|neutral|stone)-(?:8|9)\d\d|bg-black|tone="dark"|from-slate-9\d\d|bg-gradient-to-\w+ from-(?:\w+)-(?:7|8|9)\d\d/;

for (const file of files) {
  const text = readFileSync(file, "utf8");
  const isTsx = /\.(t|j)sx$/.test(file);
  const isPage = /[\\/]app[\\/].*page\.(t|j)sx$/.test(file);

  if (isTsx) {
    for (const t of jsxTags(text, ["img", "Image"])) {
      if (!hasAttr(t.tag, "alt")) add("error", "img-alt", file, lineOf(text, t.index), `<${t.name}> has no alt attribute (use alt="" for decorative images)`);
      if (t.name === "Image" && hasAttr(t.tag, "fill") && !hasAttr(t.tag, "sizes")) add("warn", "image-sizes", file, lineOf(text, t.index), "<Image fill> without sizes downloads the largest image variant");
    }
    for (const t of jsxTags(text, ["button"])) {
      if (!hasAttr(t.tag, "type")) add("warn", "button-type", file, lineOf(text, t.index), '<button> without type defaults to "submit" inside forms');
    }
    for (const t of jsxTags(text, ["a", "Link"])) {
      if (/target=["{]?["']?_blank/.test(t.tag) && !/rel=["'{][^>]*noopener/.test(t.tag)) add("error", "blank-rel", file, lineOf(text, t.index), 'target="_blank" without rel="noopener noreferrer"');
      if (t.name === "a" && /href=["']\/(?!\/)/.test(t.tag) && !/href=["']\/[^"']*\.(pdf|png|jpg|webp|svg|zip)/.test(t.tag)) add("warn", "internal-anchor", file, lineOf(text, t.index), "Internal link uses <a>; use next/link for client-side navigation");
    }
    for (const t of jsxTags(text, ["iframe"])) {
      if (!hasAttr(t.tag, "title")) add("error", "iframe-title", file, lineOf(text, t.index), "<iframe> needs a title for screen readers");
    }
    for (const t of jsxTags(text, ["div", "span", "li", "img"])) {
      if (/\sonClick=/.test(t.tag) && !/\srole=/.test(t.tag)) add("warn", "click-non-interactive", file, lineOf(text, t.index), `onClick on <${t.name}> is not keyboard accessible; use <button> or add role + key handler`);
    }
    // Dynamic Tailwind class names get purged
    for (const m of text.matchAll(/\b(?:bg|text|from|to|via|border|ring|fill|stroke)-\$\{/g)) {
      add("error", "tailwind-dynamic", file, lineOf(text, m.index), "Dynamically built Tailwind class (e.g. bg-${color}) will be purged; map to full class strings");
    }
    // Animations should respect reduced motion
    for (const m of text.matchAll(/(?<![\w:-])(animate-(?!none)[\w-]+|hover:-?translate-[xy]-[\w.]+|hover:scale-\d+|group-hover:scale-\d+)/g)) {
      add("warn", "reduced-motion", file, lineOf(text, m.index), `"${m[1]}" ignores prefers-reduced-motion; prefix with motion-safe:`);
    }
    // Contrast heuristics (flags only — verify against the real background)
    const fileHasDark = DARK_SURFACE.test(text);
    for (const m of text.matchAll(MID_SHADES)) {
      const near = text.slice(Math.max(0, m.index - 1500), m.index);
      if (!DARK_SURFACE.test(near)) add("warn", "contrast", file, lineOf(text, m.index), `"${m[1]}" is below 4.5:1 on white — use the 700 shade for small text`);
    }
    if (!fileHasDark) {
      for (const m of text.matchAll(LIGHT_SHADES)) add("warn", "contrast", file, lineOf(text, m.index), `"${m[1]}" on a light background is very low contrast`);
    }
  }

  if (isPage) {
    const h1 = (text.match(/<h1[\s>]/g) || []).length;
    if (h1 > 1) add("warn", "multiple-h1", file, 1, `${h1} <h1> elements in one page`);
    if (!/export\s+(const\s+metadata|async\s+function\s+generateMetadata|function\s+generateMetadata)/.test(text)) add("warn", "metadata", file, 1, "Page has no metadata / generateMetadata export (title & description for SEO)");
    if (/<main[\s>]/.test(text) && !/id=["']main-content["']/.test(text)) add("warn", "skip-target", file, 1, '<main> has no id="main-content" (skip-link target)');
  }
}

// Nested <main>: layout wraps children in <main> AND pages render <main>
const layout = files.find((f) => /[\\/]app[\\/]layout\.(t|j)sx$/.test(f));
if (layout) {
  const lt = readFileSync(layout, "utf8");
  const pagesWithMain = files.filter((f) => /page\.(t|j)sx$/.test(f) && /<main[\s>]/.test(readFileSync(f, "utf8")));
  if (/<main[\s>]/.test(lt) && pagesWithMain.length) add("error", "nested-main", layout, 1, `layout.tsx renders <main> and ${pagesWithMain.length} page(s) also render <main>; change the layout's <main> to <div>`);
  if (!/main-content/.test(lt)) add("warn", "skip-link", layout, 1, "No skip link found in layout (see src/components/a11y/SkipLink.tsx)");
}

// Large public assets
for (const f of walk(PUBLIC, [".png", ".jpg", ".jpeg", ".webp", ".gif", ".mp4", ".svg"])) {
  const kb = statSync(f).size / 1024;
  if (kb > 500) add("warn", "asset-size", f, 0, `${kb.toFixed(0)} KB — compress or convert to WebP/AVIF (target < 400 KB)`);
  if (/\.(png|jpe?g)$/i.test(f) && kb > 150) add("warn", "asset-format", f, 0, `${kb.toFixed(0)} KB ${f.split(".").pop()} — WebP is usually 30–70% smaller`);
}

// ── Report ────────────────────────────────────────────────────────────────
const errors = findings.filter((f) => f.severity === "error");
const warns = findings.filter((f) => f.severity === "warn");
if (args.has("--json")) {
  console.log(JSON.stringify({ scannedFiles: files.length, errors: errors.length, warnings: warns.length, findings }, null, 2));
} else {
  console.log(`\nEnergySphere audit — scanned ${files.length} source files\n`);
  const byRule = {};
  for (const f of findings) (byRule[f.rule] ??= []).push(f);
  for (const [rule, list] of Object.entries(byRule).sort()) {
    console.log(`${list[0].severity === "error" ? "✖" : "⚠"} ${rule} (${list.length})`);
    for (const f of list.slice(0, 25)) console.log(`    ${f.file}${f.line ? ":" + f.line : ""}  ${f.message}`);
    if (list.length > 25) console.log(`    … ${list.length - 25} more (use --json)`);
  }
  console.log(`\n${errors.length} error(s), ${warns.length} warning(s)${findings.length === 0 ? " — all clear ✔" : ""}\n`);
}
process.exit(errors.length > 0 || (args.has("--strict") && warns.length > 0) ? 1 : 0);
