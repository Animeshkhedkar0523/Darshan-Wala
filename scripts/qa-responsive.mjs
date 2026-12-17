import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE_URL = process.env.QA_BASE_URL || "http://localhost:3000";
const ROUTES = (process.env.QA_ROUTES || "/").split(",");
const OUT_DIR =
  "C:\\Users\\khedk\\.gemini\\antigravity\\brain\\2195bb57-0594-4ff0-a559-8855452e4c90\\scratch\\qa";

const VIEWPORTS = [
  { name: "375", width: 375, height: 812 },
  { name: "768", width: 768, height: 1024 },
  { name: "1024", width: 1024, height: 768 },
  { name: "1440", width: 1440, height: 900 },
  { name: "1920", width: 1920, height: 1080 },
];

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });

  let hasFailure = false;

  for (const route of ROUTES) {
    const safeRoute = route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "_");
    console.log(`\n=== Auditing ${BASE_URL}${route} ===`);

    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
      });
      const page = await context.newPage();
      const consoleErrors = [];
      page.on("pageerror", (err) => consoleErrors.push(err.message));

      const res = await page.goto(`${BASE_URL}${route}`, {
        waitUntil: "networkidle",
        timeout: 30000,
      });

      const status = res?.status() ?? 0;

      // Scroll through page with instant jump so lazy images trigger & settle
      await page.evaluate(async () => {
        const step = 450;
        for (let y = 0; y <= document.body.scrollHeight; y += step) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 80));
        }
        window.scrollTo({ top: 0, behavior: "instant" });
        const imgs = Array.from(document.querySelectorAll("img"));
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((res) => {
                  img.addEventListener("load", res, { once: true });
                  img.addEventListener("error", res, { once: true });
                  setTimeout(res, 2500);
                })
          )
        );
      });
      await page.waitForTimeout(300);

      const metrics = await page.evaluate(() => {
        const overflowX = document.documentElement.scrollWidth > window.innerWidth;
        const scrollWidth = document.documentElement.scrollWidth;
        const innerWidth = window.innerWidth;
        const culprits = overflowX
          ? Array.from(document.querySelectorAll("*"))
              .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
              .slice(0, 5)
              .map((el) => `${el.tagName}.${(el.className || "").toString().slice(0, 40)} (right=${Math.round(el.getBoundingClientRect().right)})`)
          : [];
        const imgs = Array.from(document.querySelectorAll("img"));
        const brokenImgs = imgs
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src") || img.alt);
        const h1 = document.querySelector("h1")?.textContent?.trim() || "";
        return { overflowX, scrollWidth, innerWidth, culprits, totalImgs: imgs.length, brokenImgs, h1 };
      });

      const shotPath = path.join(OUT_DIR, `${safeRoute}_${vp.name}.png`);
      await page.screenshot({ path: shotPath, fullPage: false });

      if (status >= 400 || metrics.overflowX || metrics.brokenImgs.length > 0 || consoleErrors.length > 0) {
        hasFailure = true;
      }

      console.log(
        `[${vp.width}x${vp.height}] HTTP ${status} | overflow=${metrics.overflowX} (${metrics.scrollWidth}/${metrics.innerWidth}) | imgs=${metrics.totalImgs} broken=${metrics.brokenImgs.length} | errors=${consoleErrors.length} | h1="${metrics.h1.slice(0, 40)}"`
      );
      if (metrics.culprits.length > 0) {
        console.log("  Overflow culprits:", metrics.culprits);
      }
      if (metrics.brokenImgs.length > 0) {
        console.log("  Broken images:", metrics.brokenImgs);
      }
      if (consoleErrors.length > 0) {
        console.log("  Console errors:", consoleErrors);
      }

      await context.close();
    }
  }

  await browser.close();
  if (hasFailure) {
    process.exitCode = 1;
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
