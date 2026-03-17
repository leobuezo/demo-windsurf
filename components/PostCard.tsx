import Image from "next/image";
import Link from "next/link";

import type { Post } from "@/lib/posts";

interface PostCardProps {
  post: Post;
  variant?: "list" | "compact";
}

const placeholder = "/next.svg";

export function PostCard({ post, variant = "list" }: PostCardProps) {
  const image = post.image || placeholder;
  const isCompact = variant === "compact";

  return (
    <article
      className={`flex ${
        isCompact ? "gap-4" : "flex-col gap-4"
      } rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg shadow-blue-900/20`}
    >
      <div
        className={`${
          isCompact ? "flex h-20 w-20 items-center justify-center" : "flex h-32 w-full items-center justify-center"
        } overflow-hidden rounded-xl bg-slate-800`}
      >
        <Image
          src={image}
          alt={post.title}
          width={isCompact ? 80 : 200}
          height={isCompact ? 80 : 200}
          className="h-full w-full object-contain"
        />
      </div>
      <div className={`flex flex-1 flex-col ${isCompact ? "gap-2" : "gap-3"}`}>
        <h3 className={`${isCompact ? "text-base" : "text-lg"} font-semibold text-slate-50`}>{post.title}</h3>
        <p className="text-sm leading-relaxed text-slate-300">{post.excerpt}</p>
        <Link
          href={post.href}
          className="text-sm font-semibold text-blue-300 underline-offset-4 transition hover:text-blue-200 hover:underline"
        >
          Leer
        </Link>
      </div>
    </article>
  );
}
