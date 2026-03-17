import { render, screen } from "@testing-library/react";

import { PostCard } from "@/components/PostCard";
import { postsFixture } from "../fixtures/posts";

describe("PostCard", () => {
  it("muestra título, excerpt y link (list)", () => {
    const post = postsFixture[0];
    render(<PostCard post={post} variant="list" />);
    expect(screen.getByText(post.title)).toBeInTheDocument();
    expect(screen.getByText(post.excerpt)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /leer/i })).toHaveAttribute("href", post.href);
  });

  it("usa fallback de imagen cuando falta image", () => {
    const post = postsFixture[1];
    render(<PostCard post={post} variant="compact" />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "/next.svg");
  });
});
