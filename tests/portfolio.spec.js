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

test("Profile and Experience controls and automatic scene changes", async ({
  page,
}) => {
  test.setTimeout(65000);
  await page.goto("/");
  await expect(page.locator(".hero-role")).toContainText("AI Developer");
  for (const [selector, count] of [
    [".wave", 3],
    [".workspace", 4],
  ]) {
    const art = page.locator(selector);
    await art.evaluate((e) =>
      e.scrollIntoView({ behavior: "instant", block: "center" }),
    );
    const label = art.locator("strong");
    const first = await label.innerText();
    await art.getByLabel("Pause animations").click();
    for (let i = 0; i < count; i++) {
      const canvas = art.locator("canvas");
      await page.waitForTimeout(550);
      const before = await canvas.evaluate((e) => e.toDataURL());
      await art.locator(".art-input").press("Enter");
      await expect
        .poll(() =>
          canvas.evaluate((e) => e.toDataURL()).then((s) => s !== before),
        )
        .toBe(true);
      await art.screenshot({
        path: test.info().outputPath(selector.slice(1) + i + ".png"),
      });
      await art.getByLabel("Next scene").click();
    }
    await expect(label).toHaveText(first);
    await art.getByLabel("Play animations").click();
    await expect(label).not.toHaveText(first, { timeout: 12000 });
    await art.getByLabel("Previous scene").click();
  }
});
