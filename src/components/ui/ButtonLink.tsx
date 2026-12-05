import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "orange" | "outline" | "ghost";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-blue text-white hover:bg-[#066da3] focus-visible:ring-blue",
  secondary:
    "bg-navy text-white hover:bg-[#0c2135] focus-visible:ring-navy",
  orange:
    "bg-orange text-white hover:bg-[#d9781b] focus-visible:ring-orange",
  outline:
    "border border-white/35 bg-white/10 text-white hover:bg-white/18 focus-visible:ring-white",
  ghost:
    "border border-border bg-white text-navy hover:border-blue hover:text-blue focus-visible:ring-blue",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  if (href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
