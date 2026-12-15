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
      await page
        .locator(".scrollViewport")
        .evaluate((el, y) => el.scrollTo({ top: y, behavior: "instant" }), y);
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
    };
    if (width === 1366) await page.getByLabel("다음 3D 작품").click();
    if (width === 390) await page.getByLabel("이전 3D 작품").click();
    const travel = await page
      .locator(".flight")
      .evaluate((stage) => stage.clientHeight - stage.children[0].clientHeight);
    const normalTravel = height * 3.15;
    const butterfly = width === 320;
    expect(
      Math.abs(travel - normalTravel * (butterfly ? 1.26 : 1)),
    ).toBeLessThan(1);
    await scroll(normalTravel * 0.27);
    await expect(page.locator(".flightType")).toHaveCSS("opacity", "1");
    await scroll(normalTravel * 0.48);
    expect((await art.boundingBox())!.width).toBeGreaterThan(
      original.width * 2.6,
    );
    const landing = () =>
      page
        .locator(".flight")
        .evaluate((el) =>
          Number(getComputedStyle(el).getPropertyValue("--dock")),
        );
    expect(await landing()).toBeLessThan(0.001);
    // At the original end of the landing only the butterfly should still be turning.
    await scroll(normalTravel * 0.87);
    expect(await landing()).toBeCloseTo(butterfly ? 0.648 : 1, 2);
    await scroll(travel * 0.92);
    expect(await landing()).toBe(1);
    await expect(page.locator(".deviceCopy .deviceJump")).toBeInViewport();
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
    await page.locator(".goalJump").click();
    await expect(page.locator("#start h2")).toBeInViewport();
    await expect
      .poll(() =>
        page
          .locator("#start")
          .evaluate((el) => Math.abs(el.getBoundingClientRect().top)),
      )
      .toBeLessThan(3);
    await scroll(
      await page
        .locator("#work")
        .evaluate(
          (el) =>
            el.getBoundingClientRect().top +
            el.closest(".scrollViewport")!.scrollTop,
        ),
    );
    await expect(page.locator("#work h2")).toBeInViewport();
    const deckTop = await page
      .locator(".deck")
      .evaluate(
        (el) =>
          el.getBoundingClientRect().top +
          el.closest(".scrollViewport")!.scrollTop,
      );
    const stride = await page
      .locator(".deck .step")
      .evaluateAll(
        (steps) =>
          steps[1].getBoundingClientRect().top -
          steps[0].getBoundingClientRect().top,
      );
    expect(stride).toBeGreaterThan(height * 0.9);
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
        () => document.documentElement.scrollHeight - innerHeight,
      ),
    ).toBe(0);
    await scroll(0);
  }
  expect(errors).toEqual([]);
});
test("wheel input eases on the home page and after navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  for (const path of ["/", "/studio"]) {
    if (path === "/studio") {
      await page
        .getByRole("link", { name: "Studio", exact: true })
        .first()
        .click();
      await page.waitForURL("**/studio");
    }
    await expect(page.locator(".scrollViewport")).toHaveClass(/\blenis\b/);
    await expect
      .poll(() =>
        page.locator(".scrollViewport").evaluate((el) => el.scrollTop),
      )
      .toBe(0);
    await page.mouse.wheel(0, 600);
    await expect(page.locator(".scrollViewport")).toHaveClass(/lenis-smooth/);
    await expect
      .poll(() =>
        page.locator(".scrollViewport").evaluate((el) => el.scrollTop),
      )
      .toBe(495);
    await expect(page.locator(".scrollViewport")).not.toHaveClass(
      /lenis-smooth/,
    );
    expect(
      await page.evaluate(() => [window.scrollY, document.body.scrollTop]),
    ).toEqual([0, 0]);
    await page.mouse.wheel(0, -600);
    await expect
      .poll(() =>
        page.locator(".scrollViewport").evaluate((el) => el.scrollTop),
      )
      .toBe(0);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".scrollViewport")).not.toHaveClass(/\blenis\b/);
});

test("fixed frame restores the inner scroll position after returning from a case study", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#work");
  const viewport = page.locator(".scrollViewport");
  await expect(page.locator(".siteFrame")).toHaveCSS("position", "fixed");
  await expect(viewport).toHaveCSS("flex-grow", "1");
  await expect(viewport).toHaveClass(/\blenis\b/);
  await expect(page.locator("#work h2")).toBeInViewport();
  const poster = page.locator(".deck .poster").first();
  await poster.evaluate((el) =>
    el.scrollIntoView({ behavior: "instant", block: "center" }),
  );
  const readTop = () => viewport.evaluate((el) => el.scrollTop);
  const start = await readTop();
  expect(start).toBeGreaterThan(2000);
  await poster.click();
  await page.waitForURL("**/work/stillform");
  await expect.poll(readTop).toBe(0);
  await page.goBack();
  await expect(page.locator(".art canvas")).toBeVisible();
  await expect.poll(readTop).toBe(start);
  expect(await page.evaluate(() => scrollY)).toBe(0);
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
      document.querySelector("#start")!.getBoundingClientRect().top -
      document.querySelector(".hero")!.getBoundingClientRect().bottom,
  );
  expect(Math.abs(gap)).toBeLessThan(1);
});

test("mobile swipes scroll the element and stop at both viewport edges", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const scroller = page.locator(".scrollViewport");
  await expect(scroller).toHaveClass(/\blenis\b/);
  await expect(page.locator("body")).toHaveCSS("position", "fixed");
  await expect(scroller).toHaveCSS("overscroll-behavior-y", "none");
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setTouchEmulationEnabled", { enabled: true });
  async function swipe(direction: number) {
    const start = 420 + direction * 180;
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: 160, y: start }],
    });
    for (let step = 1; step <= 12; step++) {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: 160, y: start - direction * step * 30 }],
      });
    }
    await session.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
  }
  const offset = () => scroller.evaluate((el) => el.scrollTop);
  await swipe(-1);
  expect(await offset()).toBe(0);
  await swipe(1);
  await expect.poll(offset).toBeGreaterThanOrEqual(450);
  await expect(scroller).not.toHaveClass(/lenis-smooth/);
  await scroller.evaluate((el) =>
    el.scrollTo({ top: el.scrollHeight, behavior: "instant" }),
  );
  await expect
    .poll(() =>
      scroller.evaluate(
        (el) => el.scrollHeight - el.clientHeight - el.scrollTop,
      ),
    )
    .toBeLessThan(1);
  await swipe(1);
  expect(
    await page.evaluate(() => [
      scrollY,
      document.body.scrollTop,
      document.documentElement.scrollTop,
    ]),
  ).toEqual([0, 0, 0]);
  expect(await scroller.evaluate((el) => el.getBoundingClientRect().top)).toBe(
    0,
  );
});
