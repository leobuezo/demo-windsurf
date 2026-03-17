import { render, screen } from "@testing-library/react";

import { talksFixture } from "../fixtures/talks";

const buildParams = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("Talk detail page", () => {
  beforeEach(() => {
    jest.resetModules();
    jest.clearAllMocks();
    // @ts-expect-error - reset fetch between tests
    delete global.fetch;
  });

  const mockFetchSequence = (responses: (typeof talksFixture[0] | typeof talksFixture | [])[]) => {
    const mock = jest.fn();
    responses.forEach((data) => {
      mock.mockResolvedValueOnce({
        ok: true,
        json: async () => data,
      });
    });
    global.fetch = mock as unknown as typeof fetch;
  };

  it("renderiza el detalle y los relacionados", async () => {
    mockFetchSequence([talksFixture[0], talksFixture]);
    const { default: TalkPage } = await import("@/app/talks/[slug]/page");
    const ui = await TalkPage(buildParams(talksFixture[0].slug));
    render(ui as React.ReactElement);

    expect(screen.getByRole("heading", { name: talksFixture[0].title, level: 1 })).toBeInTheDocument();
    expect(screen.getByText(talksFixture[0].summary)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: talksFixture[1].title, level: 3 })).toBeInTheDocument();
  });

  it("oculta sección de relacionados cuando no hay más charlas", async () => {
    mockFetchSequence([talksFixture[0], [talksFixture[0]]]);
    const { default: TalkPage } = await import("@/app/talks/[slug]/page");
    const ui = await TalkPage(buildParams(talksFixture[0].slug));
    render(ui as React.ReactElement);

    expect(screen.queryByText(/Más charlas/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Aún no hay charlas relacionadas/i)).not.toBeInTheDocument();
  });
});
