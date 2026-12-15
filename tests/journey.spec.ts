import { expect, test } from "@playwright/test";
test("a goal follows the visitor from the selected case into the editable estimate and brief", async ({
  page,
}) => {
  await page.goto("/#start");
  await page.getByRole("button", { name: /방문은 많은데/ }).click();
  await page.getByText("추천 사례 보기").click();
  await expect(page).toHaveURL(/work\/nightshift$/);
  await page.getByText("범위별 견적 보기").click();
  await expect(page.locator("#estimate select")).toHaveValue("leads");
  await page.getByText("견적 계산기", { exact: false }).last().click();
  await expect(page.locator(".quoteNumbers")).toContainText("550만 원");
  await expect(page.locator(".quoteNumbers")).toContainText("5주");
  await page.getByText("이 범위로 문의하기").click();
  await expect(page.getByLabel("참고 프로젝트")).toHaveValue("Night Shift");
  await expect(page.getByLabel("관심 서비스")).toHaveValue(
    "웹사이트 디자인 및 개발",
  );
  const field = page.getByLabel("프로젝트 내용");
  await expect(field).toHaveValue(/견적 계산기[\s\S]*550만 원 \/ 5주/);
  await field.fill("문의 흐름을 개선하려고 합니다.");
  await page.getByRole("button", { name: "다음" }).click();
  await page.getByLabel("희망 일정").fill("올해 말");
  await page.getByRole("button", { name: "다음" }).click();
  await expect(page.locator("fieldset .stepNote")).toContainText("예산 미정");
  await page.getByRole("button", { name: "이전" }).click();
  await expect(page.getByLabel("희망 일정")).toHaveValue("올해 말");
  await page.getByRole("button", { name: "이전" }).click();
  await expect(field).toHaveValue("문의 흐름을 개선하려고 합니다.");
});
