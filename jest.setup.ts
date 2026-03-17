import "@testing-library/jest-dom";
import React from "react";

// Mock next/image to use a simple img tag
jest.mock("next/image", () => {
  return function Image(props: React.ImgHTMLAttributes<HTMLImageElement>) {
    const { priority, ...rest } = props as Record<string, unknown>;
    return React.createElement("img", rest);
  };
});

// Mock next/link to render anchor
jest.mock("next/link", () => {
  return function Link({ href, children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
    return React.createElement("a", { href: typeof href === "string" ? href : "", ...rest }, children);
  };
});
