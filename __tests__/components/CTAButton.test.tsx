import { render, screen } from "@testing-library/react";

import { CTAButton } from "@/components/CTAButton";

describe("CTAButton", () => {
  it("renderiza children y href", () => {
    render(<CTAButton href="/destino">Ir</CTAButton>);
    const link = screen.getByRole("link", { name: /ir/i });
    expect(link).toHaveAttribute("href", "/destino");
  });

  it("usa clases de variante ghost", () => {
    render(
      <CTAButton href="/ghost" variant="ghost">
        Ghost
      </CTAButton>,
    );
    const link = screen.getByRole("link", { name: /ghost/i });
    expect(link.className).toMatch(/text-blue-300/);
  });
});
