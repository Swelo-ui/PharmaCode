import { chromium } from "playwright";
import assert from "node:assert/strict";
const base = process.env.TOOLS_TEST_URL || "http://127.0.0.1:3187";
const browser = await chromium.launch({
  executablePath: process.env.TOOLS_CHROMIUM,
});
try {
  const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
  page.setDefaultTimeout(6000);
  await page.route("**/*", (r) =>
    r.request().url().startsWith(base) ? r.continue() : r.abort(),
  );
  const visit = async (path) => {
    const response = await page.goto(base + path);
    assert.equal(response.status(), 200, path);
    await page.waitForTimeout(350);
  };
  await visit("/tools/");
  const paths = [
    "/tools/",
    ...(await page
      .locator(".toolCard")
      .evaluateAll((nodes) => nodes.map((n) => n.pathname))),
  ];
  assert.equal(paths.length, 8);
  const xml = await (await page.request.get(base + "/sitemap.xml")).text();
  const staticPage = await browser.newPage({ javaScriptEnabled: false });
  await staticPage.route("**/*", (r) =>
    r.request().url().startsWith(base) ? r.continue() : r.abort(),
  );
  for (const [path, count] of [
    ["/viva-questions/", 18],
    ["/pharmacy-abbreviations/", 20],
  ]) {
    await staticPage.goto(base + path);
    assert.equal(await staticPage.locator(".panel section h2").count(), count);
    assert.ok((await staticPage.locator(".panel section p").count()) >= count);
  }
  await staticPage.close();
  for (const path of paths) {
    await visit(path);
    assert.equal(await page.locator("h1").count(), 1);
    assert.equal(
      await page
        .locator(
          ".panel input:not(label input),.panel select:not(label select),.panel textarea:not(label textarea)",
        )
        .count(),
      0,
    );
    assert.equal(
      await page
        .locator(".panel button")
        .evaluateAll(
          (nodes) =>
            nodes.filter(
              (n) => !n.getAttribute("aria-label") && !n.innerText.trim(),
            ).length,
        ),
      0,
    );
    assert.ok(
      (await page.locator("link[rel=canonical]").getAttribute("href")).endsWith(
        path,
      ),
    );
    assert.ok(
      (
        await page.locator('meta[property="og:url"]').getAttribute("content")
      ).endsWith(path),
    );
    const schema = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) =>
        nodes.map((n) => JSON.parse(n.textContent)["@type"]),
      );
    assert.ok(
      schema.includes("BreadcrumbList") &&
        schema.some((t) =>
          ["WebApplication", "CollectionPage", "LearningResource"].includes(t),
        ),
    );
    assert.ok(xml.includes(path + "</loc>"), path);
    for (const width of [320, 768, 1024, 1366]) {
      await page.setViewportSize({ width, height: 850 });
      const overflow = await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            ".tools,body>nav,.tools input,.tools select,.tools button",
          ),
        ]
          .filter(
            (n) =>
              n.getBoundingClientRect().right > innerWidth + 1 ||
              (n.matches(".tools,body>nav") &&
                n.scrollWidth > n.clientWidth + 1),
          )
          .map((n) => n.tagName),
      );
      assert.deepEqual(overflow, [], path + " " + width + " " + overflow);
    }
    await page.setViewportSize({ width: 360, height: 800 });
    const panel = page.locator(".tools .panel");
    const select = (label, v) =>
      panel.getByLabel(label).selectOption({ label: v });
    const button = (name) =>
      panel.getByRole("button", { name, exact: true }).first();
    const has = async (s) =>
      assert.ok((await panel.innerText()).includes(s), s);
    if (path === "/tools/") {
      await page.getByLabel("Open menu").click();
      await page
        .getByRole("link", { name: "Tools", exact: true })
        .first()
        .waitFor();
      await page.getByLabel("Close menu").click();
      await panel.locator("input").fill("spectro");
      assert.equal(await panel.locator("a").count(), 1);
      await page.keyboard.press("Tab");
      assert.equal(
        await page.locator(":focus").getAttribute("href"),
        "/tools/uv-vis-spectrophotometer-calculator/",
      );
    }
    if (path.includes("uv-vis-spectrophotometer")) {
      await has("31.622");
      await panel.getByRole("tab", { name: "Calibration Curve" }).click();
      await has("R² = 1");
      await panel.locator("input[type=file]").setInputFiles({
        name: "test.csv",
        mimeType: "text/csv",
        buffer: Buffer.from("x,y\n1,0.1\n2,0.2\n3,0.3"),
      });
      await panel.getByText(/2\.5 µg/).waitFor();
      for (const name of ["Export CSV", "Export SVG Graph"]) {
        const [file] = await Promise.all([
          page.waitForEvent("download"),
          button(name).click(),
        ]);
        assert.equal(await file.failure(), null);
      }
      await panel.getByRole("tab", { name: "Wavelength Scan" }).click();
      await has("250 nm");
    }
    if (path.includes("beer-")) {
      await select("Solve for", "Concentration");
      await has("0.001 mol/L");
    }
    if (path.includes("gpat-")) {
      await has("291 / 500");
      await panel.getByLabel("Correct", { exact: true }).fill("130");
      await has("totalling 125");
      await select("Entry mode", "Answer key");
      await panel.locator("textarea").first().fill("A".repeat(125));
      await panel
        .locator("textarea")
        .last()
        .fill("A".repeat(100) + "B".repeat(25));
      await has("375 / 500");
      await select("Entry mode", "Subject totals");
      await panel.locator("textarea").fill("One, 50, 10, 0\nTwo, 45, 15, 5");
      await has("355 / 500");
      await Promise.all([
        page.waitForEvent("download"),
        button("Download scorecard").click(),
      ]);
    }
    if (/(sgpa|cgpa)/.test(path)) {
      await has("8.60");
      await select("Grading rules", "RGPV B.Pharm · §6.6");
      await has("8.60");
    }
    if (path.includes("abbreviations")) {
      await panel.locator("input").fill("chromatography");
      await has("HPLC");
    }
    if (path.includes("viva")) {
      await select("Practice mode", "Exam");
      assert.equal(await panel.locator("summary").count(), 0);
      await select("Practice mode", "Flashcards");
      await panel.locator("summary").press("Enter");
      await button("Mark learned").click();
      await page.reload();
      await panel.getByText(/1 of 18/).waitFor();
    }
    console.log("PASS", path);
  }
  for (const path of ["/", "/syllabus/", "/notes/", "/gpat-mock/"])
    await visit(path);
  console.log("Existing public routes OK");
} finally {
  await browser.close();
}
