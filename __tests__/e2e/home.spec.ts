import { expect, test } from "@playwright/test";

// Navega a la home y valida elementos clave visibles.
test.describe("Home page", () => {
  test("muestra hero y CTA About", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { name: /Construyo productos digitales/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /ver más/i })).toHaveAttribute("href", "/about");
  });
});
