import React from "react";
import { render, screen } from "@testing-library/react";
import { postsFixture } from "../fixtures/posts";

describe("Home page", () => {
  beforeEach(() => {
    jest.resetModules();
    jest.clearAllMocks();
    // @ts-expect-error - reset fetch between tests
    delete global.fetch;
  });

  const mockFetch = (data: typeof postsFixture | []) => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => data,
    }) as unknown as typeof fetch;
  };

  it("muestra hero y CTA About", async () => {
    mockFetch(postsFixture);
    const Home = (await import("@/app/page")).default;
    const ui = await Home();
    render(ui as React.ReactElement);
    expect(screen.getByText(/Construyo productos digitales/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /ver más/i })).toHaveAttribute("href", "/about");
  });

  it("renderiza destacado y lista de posts", async () => {
    mockFetch(postsFixture);
    const Home = (await import("@/app/page")).default;
    const ui = await Home();
    render(ui as React.ReactElement);
    expect(screen.getByText(postsFixture[0].title)).toBeInTheDocument();
    expect(screen.getByText(postsFixture[1].title)).toBeInTheDocument();
  });

  it("muestra estado vacío cuando no hay posts", async () => {
    mockFetch([]);
    const Home = (await import("@/app/page")).default;
    const ui = await Home();
    render(ui as React.ReactElement);
    expect(screen.getByText(/Aún no hay artículos publicados/i)).toBeInTheDocument();
  });
});
