import React from "react";
import { render, screen } from "@testing-library/react";
import { postsFixture } from "../fixtures/posts";

describe("Blog listing page", () => {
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

  it("muestra el destacado y la lista de posts", async () => {
    mockFetch(postsFixture);
    const { default: Blog } = await import("@/app/blog/page");
    const ui = await Blog();
    render(ui as React.ReactElement);
    expect(screen.getByText(/Blog destacado/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: postsFixture[0].title, level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: postsFixture[0].title, level: 3 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: postsFixture[1].title, level: 3 })).toBeInTheDocument();
  });

  it("muestra estado vacío cuando no hay posts", async () => {
    mockFetch([]);
    const { default: Blog } = await import("@/app/blog/page");
    const ui = await Blog();
    render(ui as React.ReactElement);
    expect(screen.getByText(/Aún no hay artículos publicados/i)).toBeInTheDocument();
  });
});
