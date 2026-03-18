import type { Page } from "playwright";
export default async function init(page: Page) {
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
}