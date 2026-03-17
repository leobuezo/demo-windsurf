import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost";

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

const baseClass =
  "inline-flex w-fit items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950";

const variants: Record<Variant, string> = {
  primary: "bg-blue-500 text-slate-950 hover:bg-blue-400",
  ghost: "text-blue-300 hover:text-blue-200 hover:underline underline-offset-4",
};

export function CTAButton({ href, children, variant = "primary", className }: CTAButtonProps) {
  return (
    <Link href={href} className={`${baseClass} ${variants[variant]} ${className ?? ""}`}>
      {children}
    </Link>
  );
}
