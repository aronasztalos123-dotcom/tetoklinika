import { chromium } from "playwright-core";

const run = async () => {
  const browser = await chromium.launch({
    executablePath:
      "C:\\Users\\aron2\\AppData\\Local\\ms-playwright\\chromium-1217\\chrome-win64\\chrome.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(4000);

  const sticky = page.locator("div.lg\\:sticky").first();
  // Scroll once to the element and back so lazy content/hydration settles before measuring
  await sticky.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  const docY = await sticky.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);

  const ys = [];
  for (const offset of [100, 300, 700]) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), docY - 200 + offset);
    await page.waitForTimeout(350);
    const box = await sticky.boundingBox();
    ys.push(Math.round(box?.y ?? -999));
  }

  console.log("viewport Y of sticky media at 3 scroll depths:", ys.join(", "));
  const pinned = Math.abs(ys[1] - ys[2]) < 2;
  console.log(
    pinned
      ? "STICKY WORKS: image stays pinned while content scrolls"
      : "STICKY BROKEN: image scrolls away"
  );

  await page.screenshot({ path: "scripts/sticky-check.png" });
  await browser.close();
  process.exit(pinned ? 0 : 1);
};

run().catch((e) => {
  console.error(e);
  process.exit(2);
});
