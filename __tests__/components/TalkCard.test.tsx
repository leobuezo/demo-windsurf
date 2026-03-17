import { render, screen } from "@testing-library/react";

import { TalkCard } from "@/components/TalkCard";
import { talksFixture } from "../fixtures/talks";

describe("TalkCard", () => {
  it("muestra título, summary y link (list)", () => {
    const talk = talksFixture[0];
    render(<TalkCard talk={talk} variant="list" />);
    expect(screen.getByText(talk.title)).toBeInTheDocument();
    expect(screen.getByText(talk.summary)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /ver charla/i })).toHaveAttribute("href", talk.href);
  });

  it("usa fallback de imagen cuando falta image", () => {
    const talk = talksFixture[1];
    render(<TalkCard talk={talk} variant="compact" />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "/next.svg");
  });
});
