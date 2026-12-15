import sharp from "sharp";
import { expect, test, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";

async function download(page: Page, name: RegExp) {
  const ready = page.waitForEvent("download");
  await page.getByText(name).click();
  const file = await ready;
  return readFile(await file.path());
}

test("3D scenes, motion, menu and studio", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  await page.goto("/");
  await expect(page.locator("canvas")).toBeVisible();
  await page.getByLabel("모션 재생").click();
  await page.getByLabel("모션 정지").click();
  for (const id of ["02", "03", "01"]) {
    await page.getByLabel("다음 3D 작품").click();
    await expect(page.locator(".index span")).toHaveText(id);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByLabel("메뉴 열기").click();
  await page.getByText("Services", { exact: true }).first().click();
  await expect(page).toHaveURL(/\/services$/);
  await page.locator("summary").first().click();
  await expect(page.locator("details p").first()).toBeVisible();
  expect(errors).toEqual([]);
});

test("gallery index, zoom, keys and return", async ({ page }) => {
  await page.goto("/#work");
  await page.locator("a.stillform").click();
  await expect(page).toHaveURL(/\/work\/stillform$/);
  await page.locator(".goLive").click();
  await page.getByText("Index").click();
  await page.locator(".photoIndex button").nth(1).click();
  await page.getByLabel("사진 크게 보기").click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Escape");
  await expect(page.locator("h2")).toHaveText("Interval");
  await page.getByText("All work").click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator(".works .project")).toHaveCount(5);
});

test("tempo, playback and 16-bit PCM output", async ({ page }) => {
  await page.goto("/phase");
  await page.getByText("모두 지우기").click();
  await expect(page.getByText("WAV 저장")).toBeDisabled();
  await page.getByLabel("Kick 1", { exact: true }).click();
  await page.getByText("Play", { exact: true }).click();
  await expect(page.locator(".now").first()).toBeVisible();
  await page.getByText("Stop", { exact: true }).click();
  const bytes = await download(page, /WAV 저장/);
  expect(bytes.toString("ascii", 0, 4)).toBe("RIFF");
  expect(bytes.readUInt32LE(24)).toBe(44100);
  expect(bytes.length).toBe(44 + 44100 * 2 * 2);
  expect(bytes.subarray(44).some((v) => v > 0)).toBe(true);
});

test("poster title, palette, high-resolution PNG", async ({ page }) => {
  await page.goto("/bloom");
  await page.getByLabel("포스터 제목").fill("물결");
  await page.getByText("Ocean").click();
  await expect(page.getByText("Ocean")).toHaveAttribute("aria-pressed", "true");
  const file = await download(page, /PNG 저장/);
  expect(file.toString("ascii", 1, 4)).toBe("PNG");
  expect([file.readUInt32BE(16), file.readUInt32BE(20)]).toEqual([1600, 2000]);
});

test("split times including fractional km, input errors, CSV", async ({
  page,
}) => {
  await page.goto("/nightshift");
  await expect(page.locator("output")).toContainText("5′00″");
  await page.getByText("Full").click();
  await page.getByLabel("분", { exact: true }).fill("99");
  await expect(page.locator(".planner").getByRole("alert")).toBeVisible();
  await page.getByLabel("분", { exact: true }).fill("00");
  await page.getByLabel("시간", { exact: true }).fill("4");
  await expect(page.locator("li")).toHaveCount(43);
  const csv = await download(page, /CSV 저장/);
  expect(csv.toString().endsWith("42.195,04:00:00")).toBe(true);
});

test("submission, storage, validation and throttling in isolated database", async ({
  page,
  request,
}) => {
  await page.goto("/contact");
  const email = Date.now() + "@example.org";
  const data = {
    name: "테스트",
    email,
    service: "웹사이트 디자인 및 개발",
    message: "테스트 프로젝트",
    consent: "on",
  };
  await page.getByLabel("프로젝트 내용").fill(data.message);
  await page.getByRole("button", { name: "다음" }).click();
  await page.getByRole("button", { name: "다음" }).click();
  await page.getByLabel("이름 또는 회사명").fill(data.name);
  await page.getByLabel("회신 이메일").fill(email);
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "문의 보내기" }).click();
  await expect(page.getByText("문의가 접수되었습니다.")).toBeVisible();
  const db = new DatabaseSync("qa/test-data/inquiries.sqlite", {});
  const saved = db
    .prepare("SELECT id,message FROM inquiries WHERE email=?")
    .get(email);
  const oldId = crypto.randomUUID();
  db.prepare(
    "INSERT INTO inquiries(id,received) VALUES(?,unixepoch('now','-91 days'))",
  ).run(oldId);
  expect(saved?.message).toBe(data.message);
  await expect(page.getByRole("status")).toContainText(String(saved?.id));
  const url = "/api/inquiries";
  expect((await request.get(url)).status()).toBe(405);
  expect(
    (await request.post(url, { data: { ...data, consent: "off" } })).status(),
  ).toBe(400);
  expect(
    (
      await request.post(url, { data: { ...data, message: "x".repeat(25000) } })
    ).status(),
  ).toBe(413);
  for (const status of [201, 201, 429])
    expect((await request.post(url, { data })).status()).toBe(status);
  expect(
    db.prepare("SELECT id FROM inquiries WHERE id=?").get(oldId),
  ).toBeUndefined();
  expect(
    db.prepare("SELECT count(*) AS n FROM inquiries WHERE email=?").get(email)
      ?.n,
  ).toBe(3);
  db.close();
});

test("no horizontal scrolling on compact, tablet and desktop viewports", async ({
  page,
}) => {
  for (const path of [
    "/",
    "/stillform",
    "/phase",
    "/nightshift",
    "/bloom",
    "/contact",
    "/guides",
    ...["renewal", "identity", "motion", "campaign"].map(
      (slug) => "/guides/" + slug,
    ),
    "/work",
    "/services",
    "/studio",
    ...["stillform", "phase", "bloom", "nightshift", "fluxform"].map(
      (id) => "/work/" + id,
    ),
  ]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [
      [320, 640],
      [390, 844],
      [768, 1024],
      [1024, 768],
      [1440, 900],
    ]) {
      await page.setViewportSize({ width, height });
      const excess = await page
        .locator(".scrollViewport")
        .evaluate((el) => el.scrollWidth - el.clientWidth);
      expect.soft(excess, path + " " + width).toBeLessThanOrEqual(0);
    }
  }
});

test("fallback art still switches when WebGL is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (type: string, ...args: unknown[]) {
        return type === "webgl2"
          ? null
          : Reflect.apply(original, this, [type, ...args]);
      },
    });
  });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator(".art canvas")).toHaveCount(0);
  await page.getByLabel("이전 3D 작품").click();
  await expect(page.locator(".art")).toHaveCSS(
    "background-image",
    /nature-2.webp/,
  );
  for (let i = 0; i < 3; i++) {
    expect(
      await page.evaluate(async (n) => {
        const image = new Image();
        image.src = "/nature-" + n + ".webp";
        await image.decode();
        return image.naturalWidth;
      }, i),
    ).toBeGreaterThan(1000);
  }
});

test("category, case study, related service and inquiry context", async ({
  page,
}) => {
  await page.goto("/work");
  await page.getByRole("button", { name: "Interactive", exact: true }).click();
  await expect(page.locator(".project")).toHaveCount(2);
  await page.locator(".project.phase").click();
  await expect(page.locator(".goLive")).toHaveAttribute("href", "/phase");
  await expect(page.locator(".nextProject")).toHaveAttribute(
    "href",
    "/work/bloom",
  );
  await page.getByText("이런 프로젝트 문의하기").click();
  await expect(page.getByLabel("참고 프로젝트")).toHaveValue("Phase 16");
  await expect(page.getByLabel("관심 서비스")).toHaveValue("인터랙티브 콘텐츠");
  const email = Date.now() + "-phase@example.org";
  await page
    .getByLabel("프로젝트 내용")
    .fill("인터랙티브 음향 전시를 의뢰합니다.");
  await page.getByRole("button", { name: "다음" }).click();
  await page.getByLabel("희망 일정").fill("내년 봄");
  await page.getByLabel("예산 범위").fill("협의 희망");
  await page.getByRole("button", { name: "다음" }).click();
  await page.getByLabel("이름 또는 회사명").fill("상담 테스트");
  await page.getByLabel("회신 이메일").fill(email);
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "문의 보내기" }).click();
  await expect(page.getByText("문의가 접수되었습니다.")).toBeVisible();
  const db = new DatabaseSync("qa/test-data/inquiries.sqlite", {
    readOnly: true,
  });
  const row = db.prepare("SELECT * FROM inquiries WHERE email=?").get(email);
  db.close();
  expect(row?.service).toBe("인터랙티브 콘텐츠");
  for (const text of ["Phase 16", "내년 봄", "협의 희망", "음향 전시"])
    expect(row?.message).toContain(text);
  await page.goto("/work/fluxform");
  await page.locator(".related a").first().click();
  await expect(page.locator("#motion h2")).toBeInViewport();
  await page.getByText("3D 그래픽과 모션 문의").click();
  await expect(page.getByLabel("관심 서비스")).toHaveValue("3D 및 모션");
});
test("immersive mode, motion playback, rotate, reset and Escape", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".art canvas")).toBeVisible();
  await page.getByLabel("작품 확대", { exact: true }).click();
  await expect(page.getByText("Papillon")).toBeVisible();
  for (const name of ["Lotus", "Medusa"]) {
    await page.getByLabel("다음 3D 작품").click();
    await expect(page.getByText(name)).toBeVisible();
  }
  const art = page.locator("canvas");
  const box = (await art.boundingBox())!;
  await page.mouse.move(5, 5);
  // Small changes in transparent blending can occur on identical camera poses.
  async function frame() {
    return sharp(await art.screenshot())
      .removeAlpha()
      .raw()
      .toBuffer();
  }
  const start = await frame();
  async function difference() {
    const pixels = await frame();
    expect(pixels.length).toBe(start.length);
    let total = 0;
    for (let i = 0; i < pixels.length; i++)
      total += Math.abs(pixels[i] - start[i]);
    return total / start.length;
  }
  await page.mouse.move(box.x + box.width * 0.4, box.y + box.height * 0.45);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.45, {
    steps: 6,
  });
  await page.mouse.up();
  expect(await difference()).toBeGreaterThan(5);
  await page.getByLabel("회전 초기화").click();
  await page.mouse.move(5, 5);
  expect(await difference()).toBeLessThan(0.02);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation")).toBeVisible();
});
