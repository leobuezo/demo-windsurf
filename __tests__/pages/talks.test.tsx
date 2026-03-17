import React from "react";
import { render, screen } from "@testing-library/react";

import { talksFixture } from "../fixtures/talks";

describe("Talks listing page", () => {
  beforeEach(() => {
    jest.resetModules();
    jest.clearAllMocks();
    // @ts-expect-error - reset fetch between tests
    delete global.fetch;
  });

  const mockFetch = (data: typeof talksFixture | []) => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => data,
    }) as unknown as typeof fetch;
  };

  it("muestra hero y lista de charlas", async () => {
    mockFetch(talksFixture);
    const Talks = (await import("@/app/talks/page")).default;
    const ui = await Talks();
    render(ui as React.ReactElement);
    expect(screen.getByText(/Charlas sobre producto/i)).toBeInTheDocument();
    expect(screen.getByText(/Talk A/)).toBeInTheDocument();
  });

  it("muestra estado vacío cuando no hay charlas", async () => {
    mockFetch([]);
    const Talks = (await import("@/app/talks/page")).default;
    const ui = await Talks();
    render(ui as React.ReactElement);
    expect(screen.getByText(/Aún no hay charlas publicadas/i)).toBeInTheDocument();
  });
});
