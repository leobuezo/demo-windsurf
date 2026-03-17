import type { Talk } from "@/lib/talks";

export const talksFixture: Talk[] = [
  {
    id: 1,
    title: "Talk A",
    summary: "Resumen A",
    href: "/talks/talk-a",
    slug: "talk-a",
    image: "/next.svg",
    speaker: "Speaker A",
    date: "2024-01-01",
    duration: "30 min",
    tags: ["tag1"],
    content: ["Contenido A"],
  },
  {
    id: 2,
    title: "Talk B",
    summary: "Resumen B",
    href: "/talks/talk-b",
    slug: "talk-b",
    image: "",
    speaker: "Speaker B",
    date: "2024-02-02",
    duration: "25 min",
    tags: ["tag2"],
    content: ["Contenido B"],
  },
];
