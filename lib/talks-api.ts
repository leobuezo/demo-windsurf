import type { Talk } from "@/lib/talks";

const TALKS_ENDPOINT = process.env.TALKS_API_URL ?? "http://localhost:4000/talks";

export async function fetchTalks(): Promise<Talk[]> {
  try {
    const response = await fetch(TALKS_ENDPOINT, { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`Failed to fetch talks: ${response.status}`);
    }

    const data = (await response.json()) as Talk[];
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching talks", error);
    return [];
  }
}

export async function fetchTalkBySlug(slug: string): Promise<Talk | undefined> {
  try {
    const response = await fetch(`${TALKS_ENDPOINT}/${slug}`, { cache: "no-store" });

    if (!response.ok) {
      if (response.status === 404) return undefined;
      throw new Error(`Failed to fetch talk: ${response.status}`);
    }

    const data = (await response.json()) as Talk;
    return data;
  } catch (error) {
    console.error("Error fetching talk", error);
    return undefined;
  }
}

export async function fetchTalkById(id: number): Promise<Talk | undefined> {
  return fetchTalkBySlug(String(id));
}
