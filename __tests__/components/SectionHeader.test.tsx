import { render, screen } from "@testing-library/react";

import { SectionHeader } from "@/components/SectionHeader";

describe("SectionHeader", () => {
  it("muestra eyebrow y título", () => {
    render(<SectionHeader eyebrow="Eyebrow" title="Título" />);
    expect(screen.getByText(/Eyebrow/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /título/i })).toBeInTheDocument();
  });

  it("muestra CTA cuando se provee", () => {
    render(<SectionHeader title="Sección" ctaLabel="Ver más" ctaHref="/ruta" />);
    const link = screen.getByRole("link", { name: /ver más/i });
    expect(link).toHaveAttribute("href", "/ruta");
  });
});
