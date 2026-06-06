import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-charcoal focus:ring-offset-2 focus:ring-offset-ivory";
  const variants = {
    primary:
      "bg-gold text-charcoal shadow-soft hover:-translate-y-0.5 hover:bg-goldDark",
    secondary:
      "border border-charcoal/15 bg-white/70 text-charcoal hover:-translate-y-0.5 hover:border-charcoal hover:bg-white",
    ghost: "text-charcoal underline-offset-4 hover:underline",
  };

  const isExternal = href.startsWith("http");
  const classes = `${base} ${variants[variant]} ${className}`;

  if (isExternal) {
    return (
      <a
        className={classes}
        href={href}
        target="_blank"
        rel="noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} {...props}>
      {children}
    </Link>
  );
}
