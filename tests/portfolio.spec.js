import { test, expect } from "@playwright/test";
for (const width of [1440, 390, 320, 820]) {
  test("Portfolio at " + width, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.setViewportSize({ width, height: 900 });
    if (width === 320) await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(
      page.locator(width === 320 ? ".static-globe" : "canvas").first(),
    ).toBeVisible();
    await expect(page.locator("h1")).toHaveCSS("opacity", "1");
    await page.waitForTimeout(900);
    await page.screenshot({ path: test.info().outputPath("home.png") });
    for (const title of ["Gallery", "Prism", "Obsidian"]) {
      await page.getByTitle(title, { exact: true }).click();
      await expect(page.getByTitle(title, { exact: true })).toHaveClass(
        /selected/,
      );
    }
    expect(
      await page
        .locator("header")
        .evaluate((e) => e.scrollWidth <= e.clientWidth),
    ).toBeTruthy();
    for (const section of ["about", "experience"]) {
      const illustration = page.locator(
        "#" + section + " ." + (section === "about" ? "wave" : "workspace"),
      );
      await illustration.evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      await expect(illustration).toHaveClass(/playing/);
      await page.waitForTimeout(500);
      await page.screenshot({ path: test.info().outputPath(section + ".png") });
    }
    if (width < 940) await page.getByLabel("Toggle navigation").click();
    await page.getByRole("button", { name: "Projects", exact: true }).click();
    await expect(page.locator("#projects h2")).toBeInViewport();
    await page.waitForTimeout(900);
    for (const i of width === 1440 ? [0, 1, 2, 3, 4, 5] : [0, 3]) {
      const card = page.locator(".project-card").nth(i);
      await card.evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      await page.waitForTimeout(550);
      await expect(
        card.locator(width === 320 ? "img" : "canvas"),
      ).toBeVisible();
      if (i === 3)
        await page.screenshot({ path: test.info().outputPath("traffic.png") });
      await card.getByText("Explore project").click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await expect(
        page.getByRole("dialog").locator(width === 320 ? "img" : "canvas"),
      ).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
    }
    expect(errors).toEqual([]);
  });
}

for (const [selector, count] of [
  [".wave", 3],
  [".workspace", 4],
]) {
  test(
    selector + " cycles automatically without manual navigation",
    async ({ page }) => {
      await page.goto("/");
      const art = page.locator(selector);
      await art.evaluate((e) =>
        e.scrollIntoView({ behavior: "instant", block: "center" }),
      );
      await expect(art).toHaveClass(/playing/);
      await expect(art.locator("button:not(.art-input)")).toHaveCount(0);
      await expect(art).toHaveText("");
      const label = art.locator(".art-input");
      const seen = new Set([await label.getAttribute("aria-label")]);
      for (let i = 1; i < count; i++) {
        const current = await label.getAttribute("aria-label");
        if (i === 2) {
          await page.waitForTimeout(2500);
          await art.locator(".art-input").press("Enter");
        }
        await expect(label).not.toHaveAttribute("aria-label", current, {
          timeout: i === 2 ? 4000 : 6500,
        });
        seen.add(await label.getAttribute("aria-label"));
      }
      expect(seen.size).toBe(count);
    },
  );
}
