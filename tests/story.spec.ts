import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { chapters, layers } from "../src/data/story";
import { projects } from "../src/data/projects";
for (const [width, height] of [
  [360, 800],
  [390, 844],
  [768, 1024],
  [1366, 768],
  [1440, 900],
]) {
  test("story " + width, async ({ page }, info) => {
    test.setTimeout(90000);
    await page.setViewportSize({ width, height });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") console.log(msg.text().slice(0, 200));
    });
    await page.goto("/");
    await page.waitForTimeout(850);
    const snap = async (name: string) => {
      await page.waitForTimeout(180);
      await page.screenshot({ path: info.outputPath(name + ".png") });
    };
    console.log(
      width,
      await page.evaluate(() =>
        performance
          .getEntriesByType("resource")
          .reduce((s, r) => s + (r as PerformanceResourceTiming).transferSize, 0),
      ),
    );
    for (const { id } of chapters) {
      await page.goto("/#" + id);
      await snap(id);
      if (id !== "mobile") continue;
      await expect(page.locator("#mobile canvas")).toBeVisible();
      if (width === 360 || width === 1366) {
        console.log(
          "scroll sample",
          width,
          await page.evaluate(async () => {
            const el = document.getElementById("mobile")!;
            const travel = el.offsetHeight - el.firstElementChild!.clientHeight;
            const start = performance.now();
            for (let i = 0; i < 60; i++) {
              await new Promise(requestAnimationFrame);
              window.scrollBy(0, el.getBoundingClientRect().top - 64 + (travel * i) / 60);
            }
            return {
              msPerFrame: (performance.now() - start) / 60,
              phone: performance
                .getEntriesByType("resource")
                .filter((r) => r.name.includes("/Phone-"))
                .map((r) => (r as PerformanceResourceTiming).transferSize),
            };
          }),
        );
      }
      const buttons = page.locator("#mobile button");
      for (const index of [0, 1, 2, 3, 4, 3, 2, 1, 0]) {
        const button = buttons.nth(index);
        if (index === 4) await button.click();
        await button.focus();
        await button.press("Enter");
        await expect(button).toHaveAttribute("aria-pressed", "true");
        await expect(page.locator("#mobile p")).toHaveText(layers[index].body.id);
        await snap(layers[index].node);
      }
      console.log("bounds", width, await page.locator("#mobile>div").boundingBox());
    }
    expect(errors).toEqual([]);
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  });
}
test("static archive", async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#mobile");
  await page.locator("#mobile button").first().click();
  await expect(page.locator("#mobile")).toContainText(layers[0].body.id);
  expect(
    await page.evaluate(() =>
      performance.getEntriesByType("resource").some((r) => r.name.includes("/Phone-")),
    ),
  ).toBe(false);
  await page.getByRole("button", { name: /English/ }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.locator("#work fieldset button").nth(1).click();
  await page.goto("/#project-q001");
  for (const { id } of projects) await expect(page.locator("#project-" + id)).toHaveCount(1);
  await page.reload();
  await expect(page.locator("#project-q001")).toBeInViewport();
  await expect(page.locator("#project-q001 details")).toHaveJSProperty("open", true);
  await page.goto("/#contact");
  await page.goBack();
  await expect(page.locator("#project-q001")).toBeInViewport();
  await page.goForward();
  await expect(page.locator("#contact")).toBeInViewport();
  expect((await request.head("/cv/imron-rosdiana-cv.pdf")).ok()).toBeTruthy();
  await expect(page.locator("#reel video").first()).toHaveJSProperty("paused", true);
  const result = await new AxeBuilder({ page }).analyze();
  console.log(result.violations.map((v) => [v.id, v.nodes.length, v.nodes[0].html.slice(0, 140)]));
  expect(result.violations.map((v) => v.id)).toEqual([]);
});
test("mode, language, context loss and short screens", async ({ page }) => {
  await page.goto("/#mobile");
  await page.locator("#mobile button").nth(2).click();
  await page.getByRole("button", { name: /English/ }).click();
  await expect(page.locator("#mobile p")).toHaveText(layers[2].body.en);
  await page.locator("header select").selectOption("static");
  await expect(page.locator("#mobile canvas")).toHaveCount(0);
  await expect(page.locator("#mobile button").nth(2)).toBeInViewport();
  await page.locator("header select").selectOption("lite");
  await expect(page.locator("#mobile canvas")).toBeVisible();
  await expect(page.locator("#mobile button").nth(2)).toHaveAttribute("aria-pressed", "true");
  await page.waitForTimeout(500);
  await page.locator("#mobile canvas").dispatchEvent("webglcontextlost");
  await expect(page.locator("#mobile canvas")).toHaveCount(0);
  await page.setViewportSize({ width: 800, height: 390 });
  await expect(page.locator("#mobile>div")).toHaveCSS("position", "static");
});
test("3D chunk unavailable", async ({ page }) => {
  await page.route("**/Phone-*.js", (route) => route.abort());
  await page.goto("/#mobile");
  await expect(page.locator("header select")).toHaveValue("static");
  await page.locator("#mobile button").last().click();
  await expect(page.locator("#mobile")).toContainText(layers[4].body.id);
});
test("native anchors, contacts, static preference and video", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.locator("#work h2")).toBeFocused();
  await page.locator("header select").selectOption("static");
  await page.reload();
  await expect(page.locator("header select")).toHaveValue("static");
  await page.goto("/#contact");
  await expect(page.locator('#contact a[href^="mailto:"]').first()).toBeVisible();
  await expect(page.locator('#contact a[href*="github.com"]').first()).toBeVisible();
  await expect(page.locator('#contact a[href*="linkedin.com"]').first()).toBeVisible();
  await page.locator('header a[href="#reel"]').click();
  await page.locator('#reel button[aria-haspopup="dialog"]').click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  for (const { id } of projects) {
    await page.goto("/#project-" + id);
    await expect(page.locator("#project-" + id)).toBeInViewport();
  }
});
