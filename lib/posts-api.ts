import type { Post } from "@/lib/posts";

const POSTS_ENDPOINT = process.env.POSTS_API_URL ?? "http://localhost:4000/posts";

export async function fetchPosts(): Promise<Post[]> {
  try {
    const response = await fetch(POSTS_ENDPOINT, { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`Failed to fetch posts: ${response.status}`);
    }

    const data = (await response.json()) as Post[];
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching posts", error);
    return [];
  }
}

export async function fetchPostBySlug(slug: string): Promise<Post | undefined> {
  try {
    const response = await fetch(`${POSTS_ENDPOINT}/${slug}`, { cache: "no-store" });

    if (!response.ok) {
      if (response.status === 404) return undefined;
      throw new Error(`Failed to fetch post: ${response.status}`);
    }

    const data = (await response.json()) as Post;
    return data;
  } catch (error) {
    console.error("Error fetching post", error);
    return undefined;
  }
}

export async function fetchPostById(id: number): Promise<Post | undefined> {
  return fetchPostBySlug(String(id));
}
