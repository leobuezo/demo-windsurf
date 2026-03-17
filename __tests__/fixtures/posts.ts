import type { Post } from "@/lib/posts";

export const postsFixture: Post[] = [
  {
    id: 1,
    title: "Post A",
    excerpt: "Excerpt A",
    href: "/blog/a",
    slug: "a",
    image: "/next.svg",
    content: ["Contenido A"],
  },
  {
    id: 2,
    title: "Post B",
    excerpt: "Excerpt B",
    href: "/blog/b",
    slug: "b",
    image: "",
    content: ["Contenido B"],
  },
];
