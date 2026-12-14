import { test, expect } from "@playwright/test";
test("scroll choreography, model continuity and overlapping projects", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  for (const [width, height] of [
    [1366, 800],
    [390, 844],
    [320, 640],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.locator(".art canvas")).toBeVisible();
    const art = page.locator(".art");
    const original = (await art.boundingBox())!;
    const canvas = await art.locator("canvas").elementHandle();
    const scroll = async (y: number) => {
      await page.evaluate(
        (y) => window.scrollTo({ top: y, behavior: "instant" }),
        y,
      );
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
    };
    if (width === 1366) await page.getByLabel("다음 3D 작품").click();
    if (width === 390) await page.getByLabel("이전 3D 작품").click();
    await scroll(height * 0.65);
    await expect(page.locator(".flightType")).toHaveCSS("opacity", "1");
    await scroll(height * 1.18);
    expect((await art.boundingBox())!.width).toBeGreaterThan(
      original.width * 2.6,
    );
    await scroll(height * 2.24);
    await expect(page.locator(".deviceCopy a")).toBeInViewport();
    await expect(page.locator(".glass strong")).toHaveText(
      width === 1366 ? "Lotus" : width === 390 ? "Medusa" : "Papillon",
    );
    expect(
      await canvas?.evaluate(
        (el) => el === document.querySelector(".art canvas"),
      ),
    ).toBe(true);
    const phone = (await page.locator(".device").boundingBox())!;
    const model = (await art.boundingBox())!;
    expect(
      Math.abs(phone.x + phone.width / 2 - model.x - model.width / 2),
    ).toBeLessThan(10);
    expect(
      Math.abs(phone.y + phone.height / 2 - model.y - model.height / 2),
    ).toBeLessThan(10);
    await scroll(0);
    await expect(page.locator(".intro")).toHaveCSS("opacity", "1");
    await expect(page.locator(".controls")).toBeVisible();
    await page.locator(".scroll").click();
    await expect(page.locator("#work h2")).toBeInViewport();
    await expect
      .poll(() =>
        page
          .locator("#work")
          .evaluate((el) => Math.abs(el.getBoundingClientRect().top)),
      )
      .toBeLessThan(3);
    const deckTop = await page
      .locator(".deck")
      .evaluate((el) => el.getBoundingClientRect().top + scrollY);
    const stride = await page
      .locator(".deck .step")
      .evaluateAll(
        (steps) =>
          steps[1].getBoundingClientRect().top -
          steps[0].getBoundingClientRect().top,
      );
    const snapshot = async (n: number) => {
      await scroll(deckTop + stride * n);
      return page.locator(".deck .poster").evaluateAll((cards) =>
        cards.map((card) => {
          const { y, width, bottom } = card.getBoundingClientRect();
          return { y, width, bottom };
        }),
      );
    };
    const pinned = await snapshot(0);
    expect(pinned).toHaveLength(4);
    expect(pinned[0].y).toBeGreaterThan(0);
    for (let i = 0; i < 3; i++) {
      const early = await snapshot(i + 0.21);
      const late = await snapshot(i + 0.68);
      for (let j = 0; j <= i; j++) {
        expect(Math.abs(early[j].y - late[j].y)).toBeLessThan(1);
        expect(late[j].width).toBeLessThan(early[j].width);
      }
      expect(late[i + 1].y).toBeLessThan(early[i + 1].y - 100);
      expect(late[i + 1].y).toBeLessThan(late[i].bottom);
    }
    const stacked = await snapshot(3);
    expect(Math.abs(stacked[0].y - pinned[0].y)).toBeLessThan(1);
    for (let i = 1; i < stacked.length; i++) {
      expect(stacked[i].y).toBeGreaterThan(stacked[i - 1].y + 8);
      expect(stacked[i].y).toBeLessThan(stacked[i - 1].bottom);
    }
    expect(stacked[3].bottom).toBeLessThan(height);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      ),
    ).toBe(0);
    await scroll(0);
  }
  expect(errors).toEqual([]);
});
test("reduced motion skips pinning and scroll-only content", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".art canvas")).toBeVisible();
  await expect(page.locator(".deviceScene")).toBeHidden();
  await expect(page.locator(".deck .step").first()).not.toHaveCSS(
    "position",
    "sticky",
  );
  const gap = await page.evaluate(
    () =>
      document.querySelector("#work")!.getBoundingClientRect().top -
      document.querySelector(".hero")!.getBoundingClientRect().bottom,
  );
  expect(Math.abs(gap)).toBeLessThan(1);
});
