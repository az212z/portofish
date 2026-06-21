import { test, expect } from "@playwright/test";

test.describe("Portofish — موقع المطعم", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/index.html");
  });

  test("RTL + العنوان الرئيسي وأزرار الحجز", async ({ page }) => {
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("h1")).toContainText("طعم البحر");
    await expect(page.getByRole("link", { name: /احجز طاولة/ }).first()).toBeVisible();
  });

  test("التقييم الحقيقي 4.9 من قوقل ظاهر", async ({ page }) => {
    await expect(page.locator(".rating-cap")).toContainText("4.9");
    await expect(page.locator(".rating-cap")).toContainText("678");
  });

  test("لا يوجد سعر مخترع في القائمة", async ({ page }) => {
    const body = await page.locator("body").innerText();
    expect(body).not.toMatch(/\d+\s*ريال/);
    expect(body).toContain("الأسعار حسب القائمة");
  });

  test("كل صورة لها alt عربي وأبعاد", async ({ page }) => {
    const imgs = page.locator("main img");
    const count = await imgs.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const img = imgs.nth(i);
      await expect(img).toHaveAttribute("alt", /.+/);
      await expect(img).toHaveAttribute("width", /\d+/);
      await expect(img).toHaveAttribute("height", /\d+/);
    }
  });

  test("التقييم النصي لا يحتوي webkit-text-stroke", async ({ page }) => {
    const stroke = await page.locator("h1").evaluate(
      (el) => getComputedStyle(el).webkitTextStroke || ""
    );
    expect(stroke).not.toMatch(/[1-9]/);
  });

  test("روابط الواتساب والاتصال صحيحة", async ({ page }) => {
    await expect(page.locator('a[href="https://wa.me/966556650922"]').first()).toBeVisible();
    await expect(page.locator('a[href="tel:0556650922"]').first()).toBeVisible();
  });

  test("نموذج الحجز يتحقق من المدخلات", async ({ page }) => {
    await page.locator("#menu").scrollIntoViewIfNeeded();
    await page.locator("#reserveForm button[type=submit]").click();
    await expect(page.locator('.err[data-for="rName"]')).toContainText(/.+/);
  });

  test("لا تمرير أفقي على الجوال", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    const overflow = await page.evaluate(
      () => document.body.scrollWidth > window.innerWidth
    );
    expect(overflow).toBeFalsy();
  });

  test("قائمة الجوال تفتح بملء الشاشة", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.locator("#burger").click();
    const menu = page.locator("#mobileMenu");
    await expect(menu).toBeVisible();
    const box = await menu.boundingBox();
    expect(box?.width).toBeGreaterThan(360);
    await expect(page.locator("#mmClose")).toBeVisible();
  });
});
