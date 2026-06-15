import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath:
    "C:\\Users\\aron2\\AppData\\Local\\ms-playwright\\chromium-1217\\chrome-win64\\chrome.exe",
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(3000);

const info = await page.evaluate(() => {
  const els = [...document.querySelectorAll("div")].filter((d) =>
    d.className.includes && typeof d.className === "string" && d.className.includes("lg:sticky")
  );
  return els.slice(0, 3).map((el) => {
    const p = el.parentElement;
    const cs = getComputedStyle(el);
    const pcs = getComputedStyle(p);
    return {
      position: cs.position,
      top: cs.top,
      elH: el.offsetHeight,
      parentH: p.offsetHeight,
      parentAlignSelf: pcs.alignSelf,
      parentTransform: pcs.transform,
      parentClass: p.className.slice(0, 100),
    };
  });
});
console.log(JSON.stringify(info, null, 1));
await browser.close();
