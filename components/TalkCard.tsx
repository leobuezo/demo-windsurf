import Image from "next/image";
import Link from "next/link";

import type { Talk } from "@/lib/talks";

interface TalkCardProps {
  talk: Talk;
  variant?: "list" | "compact";
}

const placeholder = "/next.svg";

export function TalkCard({ talk, variant = "list" }: TalkCardProps) {
  const image = talk.image || placeholder;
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
          alt={talk.title}
          width={isCompact ? 80 : 200}
          height={isCompact ? 80 : 200}
          className="h-full w-full object-contain"
        />
      </div>
      <div className={`flex flex-1 flex-col ${isCompact ? "gap-2" : "gap-3"}`}>
        <h3 className={`${isCompact ? "text-base" : "text-lg"} font-semibold text-slate-50`}>{talk.title}</h3>
        <p className="text-sm leading-relaxed text-slate-300">{talk.summary}</p>
        <Link
          href={talk.href}
          className="text-sm font-semibold text-blue-300 underline-offset-4 transition hover:text-blue-200 hover:underline"
        >
          Ver charla
        </Link>
      </div>
    </article>
  );
}
