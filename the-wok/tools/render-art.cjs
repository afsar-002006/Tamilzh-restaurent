/* Renders the procedural art to transparent WebP at two sizes.
   Usage: node tools/render-art.cjs   (needs Playwright + ImageMagick)
   Output: assets/img/dishes/<key>-{sm,lg}.webp, assets/img/scenes/table-*.webp,
           assets/img/ingredients/<key>.svg                                    */
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const art = require("./art/dishes.cjs");

const ROOT = path.resolve(__dirname, "..");
const TMP = fs.mkdtempSync(path.join(require("os").tmpdir(), "wokart-"));
const only = process.argv[2];

async function shot(page, svg, size, out) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0;background:transparent">
    <div style="width:${size}px;height:${size}px">${svg.replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`)}</div></body></html>`);
  const png = path.join(TMP, path.basename(out) + ".png");
  await page.screenshot({ path: png, omitBackground: true });
  return png;
}
function webp(png, out, px, q = 82) {
  execFileSync("convert", [png, "-resize", `${px}x${px}`, "-define", "webp:alpha-quality=90", "-quality", String(q), out]);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const key of Object.keys(art.DISHES)) {
    if (only && only !== key) continue;
    const png = await shot(page, art.dishSVG(key), 1000, key);
    webp(png, path.join(ROOT, "assets/img/dishes", `${key}-lg.webp`), 900);
    webp(png, path.join(ROOT, "assets/img/dishes", `${key}-sm.webp`), 440);
    console.log("dish", key);
  }
  if (!only || only === "table") {
    let png = await shot(page, art.tableSVG(), 2000, "table");
    webp(png, path.join(ROOT, "assets/img/scenes/table-lg.webp"), 2000, 78);
    webp(png, path.join(ROOT, "assets/img/scenes/table-sm.webp"), 1100, 78);
    png = await shot(page, art.susanSVG(), 2000, "susan");
    webp(png, path.join(ROOT, "assets/img/scenes/susan-lg.webp"), 1600, 78);
    webp(png, path.join(ROOT, "assets/img/scenes/susan-sm.webp"), 900, 78);
    console.log("table + lazy susan");
  }
  for (const [k, svg] of Object.entries(art.INGREDIENTS)) fs.writeFileSync(path.join(ROOT, "assets/img/ingredients", `${k}.svg`), svg);
  await browser.close();
  fs.rmSync(TMP, { recursive: true, force: true });
})();
