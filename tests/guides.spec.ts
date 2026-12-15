import { test, expect } from "@playwright/test";
import { guides } from "../app/guides/guides";
import { services } from "../app/contact/services";
import { disciplines } from "../app/portfolio";

test("guide checklist creates an editable brief for each service", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".homeGuides .guideTile")).toHaveCount(4);
  await page.getByRole("navigation").getByText("Guides").click();
  for (const guide of guides) {
    await page.locator(".guide-" + guide.slug).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      guide.title,
    );
    await page.getByText("준비 항목 고르기").click();
    for (const index of [0, 2])
      await page.getByLabel(guide.checklist[index]).check();
    await page.getByRole("button", { name: "문의서 초안 만들기" }).click();
    const message = page.getByLabel("프로젝트 내용");
    await expect(page.getByLabel("관심 서비스")).toHaveValue(
      services[disciplines.findIndex((d) => d.id === guide.service)],
    );
    const text = await message.inputValue();
    for (const index of [0, 2]) expect(text).toContain(guide.checklist[index]);
    for (const index of [1, 3])
      expect(text).not.toContain(guide.checklist[index]);
    await message.fill("문의서 직접 수정");
    await page.getByRole("button", { name: "다음" }).click();
    await page.getByRole("button", { name: "다음" }).click();
    await expect(page.getByRole("checkbox")).not.toBeChecked();
    await page.goto("/guides");
  }
  await page.goto("/contact?guide=motion&task=invalid&task=100");
  await expect(page.getByLabel("프로젝트 내용")).toHaveValue(
    /구체적인 제작 범위/,
  );
  await page.goto("/contact");
  await expect(page.getByLabel("프로젝트 내용")).toHaveValue("");
});
test("service examples, expanded notes and frequently asked questions", async ({
  page,
}) => {
  await page.goto("/");
  for (const [i, service] of disciplines.entries()) {
    if (i) await page.locator("#services summary").nth(i).click();
    await expect(
      page.locator("#services details[open] .offerImage"),
    ).toHaveAttribute("href", "/work/" + service.example);
  }
  await page.locator(".questions .outlineLink").click();
  await expect(page.locator("#faq details")).toHaveCount(11);
  for (const slug of [
    "stillform",
    "phase",
    "bloom",
    "nightshift",
    "fluxform",
  ]) {
    await page.goto("/work/" + slug);
    await expect(page.locator(".caseDecisions h3")).toHaveCount(2);
    const img = page.locator(".caseNotes img");
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(async (el) => {
      await (el as HTMLImageElement).decode();
    });
    await expect(page.locator(".storyText .noteLink")).toHaveAttribute(
      "href",
      /^\/guides\//,
    );
  }
});
