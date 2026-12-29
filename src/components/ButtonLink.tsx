import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "inverse" | "inverse-outline";

type ButtonSize = "default" | "compact";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-strong",
  secondary: "border border-line-strong text-ink hover:border-line-hover hover:bg-overlay-soft",
  inverse: "bg-on-accent text-accent-strong hover:bg-on-accent/90",
  "inverse-outline":
    "border border-on-accent/50 text-on-accent hover:border-on-accent hover:bg-on-accent/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "min-h-13 px-6 text-base",
  compact: "min-h-11 px-5 text-[0.9375rem]",
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "default",
  className = "",
}: ButtonLinkProps) {
  const classes = `inline-flex items-center justify-center gap-2.5 rounded-lg font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const isWeb = href.startsWith("http");
  return (
    <a href={href} className={classes} {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
