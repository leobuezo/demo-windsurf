import { posts } from "./lib/posts";
import { talks } from "./lib/talks";

const PORT = Number(process.env.PORT) || 4000;

export default {
  port: PORT,
  fetch(request: Request) {
    const { pathname } = new URL(request.url);

    if (pathname === "/posts" || pathname === "/posts/") {
      if (request.method !== "GET") {
        return new Response("Method Not Allowed", { status: 405 });
      }

      return Response.json(posts);
    }

    const postMatch = pathname.match(/^\/posts\/([^/]+)\/?$/);
    if (postMatch) {
      if (request.method !== "GET") {
        return new Response("Method Not Allowed", { status: 405 });
      }

      const slug = decodeURIComponent(postMatch[1]);
      const post = posts.find((item) => item.slug === slug || String(item.id) === slug);

      if (!post) {
        return new Response("Not Found", { status: 404 });
      }

      return Response.json(post);
    }

    if (pathname === "/talks" || pathname === "/talks/") {
      if (request.method !== "GET") {
        return new Response("Method Not Allowed", { status: 405 });
      }

      return Response.json(talks);
    }

    const talkMatch = pathname.match(/^\/talks\/([^/]+)\/?$/);
    if (talkMatch) {
      if (request.method !== "GET") {
        return new Response("Method Not Allowed", { status: 405 });
      }

      const slug = decodeURIComponent(talkMatch[1]);
      const talk = talks.find((item) => item.slug === slug || String(item.id) === slug);

      if (!talk) {
        return new Response("Not Found", { status: 404 });
      }

      return Response.json(talk);
    }

    return new Response("Not Found", { status: 404 });
  },
};

console.log(`Bun server listening on http://localhost:${PORT}`);
