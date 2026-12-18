import { test, expect } from "@playwright/test";
test("unavailable WebGL", async ({ page }) => {
  await page.addInitScript(() => {
    const ctx = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (type: string, ...args: unknown[]) {
        return type.startsWith("webgl") ? null : Reflect.apply(ctx, this, [type, ...args]);
      },
    });
  });
  await page.goto("/#mobile");
  await expect(page.locator("header select")).toHaveValue("static");
});
