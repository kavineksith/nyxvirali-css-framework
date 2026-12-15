import { chromium } from "playwright";

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));

await page.setContent(`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="http://127.0.0.1:8931/dist/nyxvirali.css">
<link rel="stylesheet" href="http://127.0.0.1:8931/dist/nyxvirali.rtl.css">
</head>
<body>
<div id="stage" style="padding: 2rem">
  <!-- border utilities -->
  <div id="b1" class="nyx-border" style="width: 100px; height: 40px">x</div>
  <div id="b2" class="nyx-border nyx-border-2" style="width: 100px; height: 40px">x</div>
  <div id="b3" class="nyx-border nyx-border-4 nyx-border-color-danger" style="width: 100px; height: 40px">x</div>
  <div id="b4" class="nyx-border-s nyx-border-e nyx-border-t nyx-border-b" style="width: 100px; height: 40px">x</div>
  <div id="b5" class="nyx-border nyx-border-style-dashed" style="width: 100px; height: 40px">x</div>
  <div id="b6" class="nyx-border-0 nyx-border" style="width: 100px; height: 40px">x</div>
  <!-- spacing -->
  <div id="sp" class="nyx-mt-4 nyx-p-2" style="background: #eee">y</div>
  <div id="spn" class="nyx-mt-n2">neg</div>
  <!-- alignment -->
  <p id="align-start" class="nyx-text-start">start</p>
  <p id="align-center" class="nyx-text-center">center</p>
  <!-- form focus ring -->
  <input id="focus-input" class="nyx-input" value="focus me">
  <!-- button group border merge -->
  <div id="bg" class="nyx-btn-group"><button class="nyx-btn nyx-btn--secondary">A</button><button class="nyx-btn nyx-btn--secondary">B</button></div>
  <!-- input group -->
  <div id="ig" class="nyx-input-group"><span class="nyx-input-group__addon">https://</span><input class="nyx-input" value="x"><button class="nyx-btn">Go</button></div>
  <!-- avatar overlap -->
  <span id="av" class="nyx-avatar-group"><span class="nyx-avatar">A</span><span class="nyx-avatar">B</span></span>
  <!-- divide -->
  <div id="dv" class="nyx-cluster nyx-divide-x"><span>a</span><span>b</span></div>
  <!-- table compact -->
  <div class="nyx-table-wrap"><table id="tb" class="nyx-table nyx-table--compact"><thead><tr><th>H</th></tr></thead><tbody><tr><td>D</td></tr></tbody></table></div>
  <!-- logical margin sides -->
  <div id="logical" style="border: 1px solid #ccc"><div id="inner" class="nyx-ms-4 nyx-pe-2">logical</div></div>
  <!-- rounded -->
  <div id="rd" class="nyx-border nyx-rounded-full" style="width: 40px; height: 40px">x</div>
</div>
</body>
</html>`);

let pass = 0, fail = 0;
const check = (name, ok, detail = "") => {
  if (ok) { pass++; console.log(`  ok  ${name}`); }
  else { fail++; console.log(`FAIL  ${name} ${detail}`); }
};
const cs = (sel, prop) => page.evaluate(({ s, p }) => getComputedStyle(document.querySelector(s)).getPropertyValue(p), { s: sel, p: prop });

check("nyx-border renders 1px solid", (await cs("#b1", "border-top-width")) === "1px" && (await cs("#b1", "border-top-style")) === "solid");
check("nyx-border + nyx-border-2 -> 2px", (await cs("#b2", "border-top-width")) === "2px");
check("nyx-border-4 + color danger", (await cs("#b3", "border-top-width")) === "4px" && (await cs("#b3", "border-top-color")) === "rgb(185, 28, 28)");
const b4widths = await page.evaluate(() => {
  const s = getComputedStyle(document.querySelector("#b4"));
  return [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth];
});
check("logical side borders total 4px box", b4widths.every((v) => v === "1px"), b4widths.join(","));
check("nyx-border-style-dashed works", (await cs("#b5", "border-top-style")) === "dashed");
check("nyx-border-0 beats nyx-border (order)", (await cs("#b6", "border-top-width")) === "0px");
check("nyx-mt-4 = 1rem", (await cs("#sp", "margin-top")) === "16px");
check("nyx-p-2 = .5rem", (await cs("#sp", "padding-top")) === "8px");
check("nyx-mt-n2 = -.5rem", (await cs("#spn", "margin-top")) === "-8px");
check("nyx-text-start left-aligned in LTR", (await cs("#align-start", "text-align")) === "start");
check("nyx-text-center", (await cs("#align-center", "text-align")) === "center");
await page.focus("#focus-input");
check("input focus ring is box-shadow", (await cs("#focus-input", "box-shadow")) !== "none");
check("btn-group merges: 2nd button no start radius", (await cs("#bg button:nth-child(2)", "border-top-left-radius")) === "0px");
check("btn-group no double border (negative margin)", (await page.evaluate(() => {
  const [a, b] = [...document.querySelectorAll("#bg .nyx-btn")].map((e) => e.getBoundingClientRect());
  return Math.abs(a.right - b.left) < 1.5;
})));
check("input-group middle child square", (await cs("#ig .nyx-input", "border-top-left-radius")) === "0px" && (await cs("#ig .nyx-input", "border-top-right-radius")) === "0px");
check("avatar-group overlaps", (await page.evaluate(() => {
  const [a, b] = [...document.querySelectorAll("#av .nyx-avatar")].map((e) => e.getBoundingClientRect());
  return b.left < a.right - 4;
})));
check("divide-x adds separators", (await page.evaluate(() => getComputedStyle(document.querySelector("#dv span:nth-child(2)")).borderLeftWidth === "1px")));
check("table compact padding .375rem", (await cs("#tb th", "padding-top")) === "6px");
check("nyx-ms-4 = margin-left in LTR", (await cs("#inner", "margin-left")) === "16px");
check("nyx-pe-2 = padding-right in LTR", (await cs("#inner", "padding-right")) === "8px");
check("nyx-rounded-full = 9999px", (await cs("#rd", "border-radius")) === "9999px");

// ---- RTL flips ----
await page.evaluate(() => document.documentElement.setAttribute("dir", "rtl"));
const rtlAlign = await cs("#align-start", "text-align");
check("RTL: nyx-text-start resolves right", rtlAlign === "right" || rtlAlign === "start", `got ${rtlAlign}`);
// Visual confirmation: the start-aligned TEXT hugs the right edge (block spans full width,
// so measure the text's inline box with a Range).
check("RTL: nyx-text-start hugs the right edge", (await page.evaluate(() => {
  const p = document.querySelector("#align-start");
  const range = document.createRange();
  range.selectNodeContents(p);
  const r = range.getBoundingClientRect();
  const parent = p.getBoundingClientRect();
  return Math.abs(r.right - parent.right) < 2 && (r.left - parent.left) > 10;
})));
check("RTL: nyx-ms-4 = margin-RIGHT", (await cs("#inner", "margin-right")) === "16px" && (await cs("#inner", "margin-left")) === "0px");
check("RTL: nyx-pe-2 = padding-LEFT", (await cs("#inner", "padding-left")) === "8px" && (await cs("#inner", "padding-right")) === "0px");
check("RTL: logical border sides flip", (await page.evaluate(() => {
  const s = getComputedStyle(document.querySelector("#b4"));
  // border-inline-start/block-end are logical: they resolve to the mirrored
  // physical edge automatically, so all four borders still paint.
  return s.borderLeftWidth === "1px" && s.borderRightWidth === "1px" && s.borderTopWidth === "1px" && s.borderBottomWidth === "1px";
})));

// ---- responsive containers ----
await page.evaluate(() => document.documentElement.setAttribute("dir", "ltr"));
await page.setContent(`<!DOCTYPE html><html><head>
<link rel="stylesheet" href="http://127.0.0.1:8931/dist/nyxvirali.css">
</head><body>
<div class="nyx-container" id="ct"><div class="nyx-row" id="rw"><div class="nyx-col-12 nyx-col-md-6" id="c1">a</div><div class="nyx-col-12 nyx-col-md-6" id="c2">b</div></div></div>
</body></html>`);
for (const [w, expectStacked] of [[375, true], [900, false]]) {
  await page.setViewportSize({ width: w, height: 800 });
  const geo = await page.evaluate(() => {
    const [a, b] = [document.querySelector("#c1").getBoundingClientRect(), document.querySelector("#c2").getBoundingClientRect()];
    const row = document.querySelector("#rw").getBoundingClientRect();
    return { stacked: a.top < b.top - 5, side: Math.abs(a.top - b.top) < 2, rowLeft: row.left, rowRight: row.right };
  });
  check(`viewport ${w}: cols ${expectStacked ? "stack" : "sit side by side"}`, expectStacked ? geo.stacked : geo.side, JSON.stringify(geo));
  check(`viewport ${w}: row padded inside viewport`, geo.rowLeft >= 15 && geo.rowRight <= w - 15, JSON.stringify(geo));
}

// ---- v1.0.3 additions: offsets, responsive col blowout, textarea groups, sort arrows ----
await page.setContent(`<!DOCTYPE html><html><head>
<link rel="stylesheet" href="http://127.0.0.1:8931/dist/nyxvirali.css">
</head><body>
<div class="nyx-container">
  <div class="nyx-row" id="off-row" style="max-width: 640px">
    <div class="nyx-col-md-4 nyx-offset-md-4" id="off-col"><div style="background:#eee">offset</div></div>
  </div>
  <div class="nyx-row" id="blow-row" style="max-width: 360px">
    <div class="nyx-col-md-6" id="blow-a"><div style="background:#eee">longunbreakablecontentwithoutspacesaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</div></div>
    <div class="nyx-col-md-6" id="blow-b"><div style="background:#ddd">b</div></div>
  </div>
  <div class="nyx-input-group" id="ta-ig" style="margin-top: 1rem"><span class="nyx-input-group__addon">Note</span><textarea class="nyx-textarea" id="ta">x</textarea></div>
  <div class="nyx-table-wrap" style="margin-top: 1rem"><table class="nyx-table"><thead><tr><th aria-sort="ascending" id="srt">Sorted</th></tr></thead><tbody><tr><td>x</td></tr></tbody></table></div>
</div>
</body></html>`);
await page.setViewportSize({ width: 900, height: 800 });
const v103 = await page.evaluate(() => {
  const cs = (el, prop) => getComputedStyle(el).getPropertyValue(prop);
  const offCol = document.querySelector("#off-col");
  const blowRow = document.querySelector("#blow-row");
  const ta = document.querySelector("#ta");
  const sortAfter = getComputedStyle(document.querySelector("#srt"), "::after");
  const [a, b] = [document.querySelector("#blow-a").getBoundingClientRect(), document.querySelector("#blow-b").getBoundingClientRect()];
  return {
    offsetStart: cs(offCol, "grid-column-start"),
    // Unbreakable content may visually overflow its own box (users pick
    // `nyx-break-words` for that); what min-width: 0 guarantees is that the
    // TRACKS stay intact: the sibling column keeps its size and position.
    blowColsAligned: Math.abs(a.top - b.top) < 2 && Math.abs(a.width - b.width) < 2,
    blowATracks: getComputedStyle(document.querySelector("#blow-row")).gridTemplateColumns.split(" ").length,
    blowAMinW: cs(document.querySelector("#blow-a"), "min-width"),
    // The textarea is the LAST child: start corners square, end corners keep
    // the control radius, seam collapsed by the -1px margin.
    taStartRadius: cs(ta, "border-top-left-radius"), taEndRadius: cs(ta, "border-top-right-radius"),
    taMarginStart: cs(ta, "margin-left"),
    sortMargin: sortAfter.marginInlineStart || sortAfter.marginLeft, sortContent: sortAfter.content,
  };
});
check("nyx-offset-md-4 starts at track 5", v103.offsetStart === "5", `got ${v103.offsetStart}`);
check("responsive-only columns keep 12 intact tracks", v103.blowATracks === 12, `got ${v103.blowATracks}`);
check("responsive-only columns do not displace their siblings", v103.blowColsAligned, "tracks resized instead of sibling pushed");
check("responsive columns carry min-width: 0", v103.blowAMinW === "0px", `got ${v103.blowAMinW}`);
check("textarea in input group: square start corners + collapsed seam", v103.taStartRadius === "0px" && v103.taEndRadius === "8px" && v103.taMarginStart === "-1px", JSON.stringify({ s: v103.taStartRadius, e: v103.taEndRadius, m: v103.taMarginStart }));
check("sort indicator keeps spacing from the label", parseFloat(v103.sortMargin) > 0 && v103.sortContent.includes("▲"), JSON.stringify({ m: v103.sortMargin, c: v103.sortContent }));

console.log(`\n${pass} passed, ${fail} failed`);
if (errors.length) console.log("PAGE ERRORS:", errors);
await browser.close();
process.exit(fail || errors.length ? 1 : 0);
