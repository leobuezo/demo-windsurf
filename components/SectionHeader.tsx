import { CTAButton } from "./CTAButton";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  align?: "start" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  align = "start",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-3 ${
        align === "center" ? "items-center text-center" : "items-start"
      } ${className ?? ""}`}
    >
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-blue-300">{eyebrow}</p>
      ) : null}
      <div className="flex w-full flex-wrap items-center gap-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">{title}</h2>
          {description ? <p className="text-base leading-relaxed text-slate-300">{description}</p> : null}
        </div>
        {ctaLabel && ctaHref ? (
          <CTAButton href={ctaHref} variant="ghost" className="ml-auto">
            {ctaLabel}
          </CTAButton>
        ) : null}
      </div>
    </div>
  );
}
