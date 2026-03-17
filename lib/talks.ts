export type Talk = {
  id: number;
  title: string;
  summary: string;
  href: string;
  slug: string;
  image: string;
  speaker: string;
  date: string;
  duration: string;
  tags: string[];
  content: string[];
};

export const talks: Talk[] = [
  {
    id: 1,
    title: "Platzi - Shipping rápido sin perder calidad",
    summary:
      "Cómo estructurar equipos para lanzar features frecuentes con menos retrabajo y más señales tempranas.",
    href: "/talks/shipping-rapido",
    slug: "shipping-rapido",
    image: "/next.svg",
    speaker: "Ana López",
    date: "2024-09-18",
    duration: "32 min",
    tags: ["delivery", "teams", "calidad"],
    content: [
      "La velocidad sin calidad se paga cara. Esta charla detalla cómo alinear a ingeniería, producto y QA con acuerdos de entrega claros y métricas compartidas.",
      "Se cubren estrategias de feature flags, ramas cortas y revisiones ligeras para reducir retrabajo y acelerar validaciones en producción.",
      "Incluye ejemplos de tableros de señales tempranas y runbooks de incidentes que permiten aprender sin frenar el ritmo de lanzamiento.",
    ],
  },
  {
    id: 2,
    title: "AI-first product thinking",
    summary: "Patrones prácticos para introducir IA en flujos existentes sin romper la experiencia del usuario.",
    href: "/talks/ai-first-product",
    slug: "ai-first-product",
    image: "/vercel.svg",
    speaker: "Luis Martínez",
    date: "2025-02-10",
    duration: "28 min",
    tags: ["ai", "product", "ux"],
    content: [
      "Adoptar IA exige claridad sobre el problema: qué decisiones automatizar y cuáles mantener bajo control humano.",
      "Se muestran patrones para experimentar con copilots, summarization y detección, manteniendo métricas de calidad y confianza.",
      "La sesión cierra con lineamientos de ética práctica, consentimiento y diseño de fallback cuando los modelos no son confiables.",
    ],
  },
];
