import { expect, test, type Page } from "@playwright/test";

let page: Page;

interface BlogFixture {
  homePath: string;
  blogPath: string;
  featured: {
    title: string;
    slug: string;
    intro: RegExp;
  };
}

const blogFixture: BlogFixture = {
  homePath: "/",
  blogPath: "/blog",
  featured: {
    title: "Platzi - Cómo construir un side project sólido",
    slug: "side-project",
    intro: /^Crear un side project sólido/,
  },
};

const gotoHomeAndAssert = async (currentPage: Page, path: string): Promise<void> => {
  await currentPage.goto(path);
  await currentPage.waitForURL(/\/?$/);
  await expect(currentPage).toHaveURL(/\/?$/);
};

test.describe("Blog E2E", () => {
  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await gotoHomeAndAssert(page, blogFixture.homePath);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test("visita listing de Blog y valida secciones", async () => {
    await page.getByRole("link", { name: /^blog$/i }).click();
    await page.waitForURL(new RegExp(`${blogFixture.blogPath}/?$`));

    await expect(page).toHaveURL(new RegExp(`${blogFixture.blogPath}/?$`));
    await expect(page.getByText(/Blog destacado/i)).toBeVisible();
    await expect(page.getByText(/Últimos artículos/i)).toBeVisible();
  });

  test("visita contenido de un blog desde destacado", async () => {
    // Ya estamos en /blog por el test anterior
    const readMore = page.getByRole("link", { name: /leer más/i }).first();
    await expect(readMore).toBeVisible();
    await readMore.click();

    await page.waitForURL(new RegExp(`/blog/${blogFixture.featured.slug}`));
    await expect(page).toHaveURL(new RegExp(`/blog/${blogFixture.featured.slug}`));

    const heading = page.getByRole("heading", { name: blogFixture.featured.title });
    await expect(heading).toBeVisible();

    const heroImage = page.getByRole("img", { name: blogFixture.featured.title });
    await expect(heroImage).toBeVisible();

    await expect(page.getByText(blogFixture.featured.intro)).toBeVisible();

    await expect(page.getByText(/Más artículos/i)).toBeVisible();

  });
});
