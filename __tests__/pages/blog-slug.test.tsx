import { render, screen } from "@testing-library/react";

import { postsFixture } from "../fixtures/posts";

const buildParams = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("Blog detail page", () => {
  beforeEach(() => {
    jest.resetModules();
    jest.clearAllMocks();
    // @ts-expect-error - reset fetch between tests
    delete global.fetch;
  });

  const mockFetchSequence = (responses: (typeof postsFixture[0] | typeof postsFixture | [])[]) => {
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
    mockFetchSequence([postsFixture[0], postsFixture]);
    const { default: BlogPost } = await import("@/app/blog/[slug]/page");
    const ui = await BlogPost(buildParams(postsFixture[0].slug));
    render(ui as React.ReactElement);

    expect(screen.getByRole("heading", { name: postsFixture[0].title, level: 1 })).toBeInTheDocument();
    expect(screen.getByText(postsFixture[0].excerpt)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: postsFixture[1].title, level: 3 })).toBeInTheDocument();
    expect(screen.queryByText(/Aún no hay artículos relacionados/i)).not.toBeInTheDocument();
  });

  it("muestra estado vacío de relacionados cuando solo hay un post", async () => {
    mockFetchSequence([postsFixture[0], [postsFixture[0]]]);
    const { default: BlogPost } = await import("@/app/blog/[slug]/page");
    const ui = await BlogPost(buildParams(postsFixture[0].slug));
    render(ui as React.ReactElement);

    expect(screen.getByText(/Aún no hay artículos relacionados/i)).toBeInTheDocument();
  });
});
