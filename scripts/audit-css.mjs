// Audit the compiled CSS for structural anomalies:
// - duplicate selectors within the same layer/scope
// - empty rules
// - properties with suspicious values
// - missing expected utility classes
import { readFile } from "node:fs/promises";
import postcss from "postcss";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = await readFile(path.join(root, "dist", "nyxvirali.css"), "utf8");

const parsed = postcss.parse(css);
const issues = [];

// 1. Duplicate selectors within the same layer/scope. Sass splits one rule
// into several blocks when declarations follow a nested @media rule; those
// splits have DISJOINT property sets and are harmless. Only flag selectors
// that re-declare the same property (a real duplicate emission).
const selectorProps = new Map(); // key -> array of Set(property)
parsed.walkRules((rule) => {
  if (rule.parent.type !== "root" && rule.parent.name !== "layer") return;
  const layer = rule.parent.type === "atrule" ? `layer:${rule.parent.params}` : "root";
  const key = `${layer}|${rule.selector}`;
  const props = new Set(rule.nodes.filter((n) => n.type === "decl").map((n) => n.prop));
  if (!selectorProps.has(key)) selectorProps.set(key, []);
  selectorProps.get(key).push(props);
});
const seen = selectorProps;
for (const [key, propSets] of seen) {
  if (propSets.length < 2) continue;
  const all = [...propSets[0]];
  const repeated = all.filter((p) => propSets.every((s) => s.has(p)));
  if (repeated.length) issues.push(`DUPLICATE property re-emission (${repeated.join(", ")}): ${key}`);
}

// 2. Empty rules.
parsed.walkRules((rule) => {
  if (rule.nodes.length === 0) issues.push(`EMPTY rule: ${rule.selector}`);
});

// 3. Suspicious property values.
parsed.walkDecls((decl) => {
  const v = decl.value;
  if (/undefined|NaN|\bnull\b/.test(v)) issues.push(`BAD value: ${decl.prop}: ${v} in ${decl.parent.selector}`);
  if (v.includes("pxpx") || v.includes("remrem")) issues.push(`BAD unit: ${decl.prop}: ${v}`);
  if (/\s{3,}/.test(v)) issues.push(`ODD spacing: ${decl.prop}: ${v} in ${decl.parent.selector}`);
});

// 4. Expected utility completeness (every spacing step x side x property x breakpoint).
const mustHave = [];
for (const step of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
  for (const p of ["m", "p"]) {
    mustHave.push(`.${p}-${step}`);
    for (const side of ["x", "y", "t", "b", "s", "e"]) mustHave.push(`.${p}${side}-${step}`);
  }
  // `-0` utilities are intentionally omitted: a negative zero margin is
  // identical to `nyx-m-0`, so step 0 skips the negative pass by design.
  if (step !== 0) {
    mustHave.push(`.m-n${step}`);
    for (const side of ["x", "y", "t", "b", "s", "e"]) mustHave.push(`.m${side}-n${step}`);
  }
}
for (const bp of ["sm", "md", "lg", "xl", "2xl"]) {
  mustHave.push(`.${bp}-mt-4`, `.${bp}-ps-2`, `.${bp}-mx-auto`, `.${bp}-p-3`, `.${bp}-mb-n4`);
}
mustHave.push(".m-auto", ".mx-auto", ".my-auto", ".ms-auto", ".me-auto", ".mt-auto", ".mb-auto");
for (const m of mustHave) {
  const cls = `.nyx-${m.slice(1)}`; // ".mt-4" -> ".nyx-mt-4"
  if (!css.includes(`${cls} {`) && !css.includes(`${cls},{`) && !css.includes(`${cls}, {`)) {
    issues.push(`MISSING utility: ${cls}`);
  }
}

// 5. Verify quoted ratio/grid values emitted verbatim.
if (!/\.nyx-ratio-16x9\s*\{\s*aspect-ratio: 16 \/ 9;/.test(css)) issues.push("MISSING/BAD: .nyx-ratio-16x9");
if (!/\.nyx-col-span-full\s*\{\s*grid-column: 1 \/ -1;/.test(css)) issues.push("MISSING/BAD: .nyx-col-span-full");
for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) {
  if (!css.includes(`.nyx-grid-cols-${n} {`)) issues.push(`MISSING: .nyx-grid-cols-${n}`);
  if (!css.includes(`.nyx-col-span-${n} {`)) issues.push(`MISSING: .nyx-col-span-${n}`);
}

// 6. Keyframes referenced by animations must exist.
const kfDefined = new Set();
parsed.walkAtRules("keyframes", (r) => kfDefined.add(r.params));
const kfUsed = new Set();
parsed.walkDecls(/^animation(-name)?$/, (d) => {
  const name = d.prop === "animation-name" ? d.value : d.value.split(/\s+/)[0];
  if (name && !name.startsWith("none")) kfUsed.add(name);
});
for (const name of kfUsed) if (!kfDefined.has(name)) issues.push(`MISSING @keyframes: ${name}`);

// 7. Custom property references must be defined.
const varsDefined = new Set();
parsed.walkDecls(/^--/, (d) => varsDefined.add(d.prop));
const varRefs = new Set();
parsed.walkDecls((d) => {
  // Only flag var() references WITHOUT an inline fallback — tokens like
  // `var(--nyx-progress, 0%)` are intentional public customization points.
  for (const m of d.value.matchAll(/var\((--[\w-]+)\s*(?:,|$|\))/g)) {
    if (!m[0].includes(",")) varRefs.add(m[1]);
  }
});
for (const v of varRefs) {
  if (!varsDefined.has(v)) issues.push(`UNDEFINED custom property referenced: ${v}`);
}

const layerNames = [];
parsed.walkAtRules("layer", (r) => layerNames.push(r.params));
console.log("layers:", layerNames.join(" | "));
console.log(`selectors: ${seen.size}, custom properties defined: ${varsDefined.size}`);
console.log(`issues found: ${issues.length}`);
for (const issue of issues) console.log("  -", issue);
